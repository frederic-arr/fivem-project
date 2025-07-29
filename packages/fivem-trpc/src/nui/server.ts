import {
  AnyRouter,
  callTRPCProcedure,
  transformTRPCResponse,
} from "@trpc/server";
import {
  isObservable,
  observable,
  Unsubscribable,
} from "@trpc/server/observable";
import {
  TRPCClientOutgoingMessage,
  TRPCResponseMessage,
} from "@trpc/server/rpc";
import {
  isAsyncIterable,
  TRPCError,
} from "@trpc/server/unstable-core-do-not-import";
import { nanoid } from "nanoid/non-secure";
import { run } from "./utils";

type NUIHandlerOptions<TRouter extends AnyRouter> = {
  router: TRouter;
  event: string;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && !Array.isArray(value) && typeof value === "object";
}

/**
 * Create a tRPC server on the runtime to recieve event from a NUI client.
 */
export function createNUIHandler<TRouter extends AnyRouter>(
  opts: NUIHandlerOptions<TRouter>
) {
  const { router, event } = opts;
  const ctx = null;

  const subscriptions = new Map<string, Unsubscribable>();

  onNet(event, (raw: string) => {
    // @ts-expect-error
    const source = global.source;
    run(async () => {
      try {
        const req = JSON.parse(raw);

        function respond(untransformedJSON: TRPCResponseMessage) {
          emitNet(
            JSON.stringify(
              transformTRPCResponse(router._def._config, untransformedJSON)
            ),
            source
          );
        }

        await createCommonHandler(router, subscriptions, null, req, respond);
      } catch (err) {
        console.error(err);
      }
    });
  });

  RegisterNuiCallbackType(event);
  on(
    `__cfx_nui:${event}`,
    async (req: TRPCClientOutgoingMessage, cb: (data: any) => void) => {
      try {
        function respond(untransformedJSON: TRPCResponseMessage) {
          cb(transformTRPCResponse(router._def._config, untransformedJSON));
        }

        await createCommonHandler(router, subscriptions, null, req, respond);
      } catch (err) {
        console.error(err);
      }
    }
  );
}

async function createCommonHandler(
  router: AnyRouter,
  subscriptions: Map<string, Unsubscribable>,
  ctx: null,
  req: TRPCClientOutgoingMessage,
  respond: (untransformedJSON: TRPCResponseMessage) => void
) {
  const { id, jsonrpc } = req;
  if (typeof id !== "string") {
    // TODO: Throw error, id is required
    return;
  }

  if (req.method === "subscription.stop") {
    subscriptions.get(id)?.unsubscribe();
    subscriptions.delete(id);
    respond({
      id,
      jsonrpc,
      result: {
        type: "stopped",
      },
    });
    return;
  }

  if (subscriptions.has(id)) {
    throw new TRPCError({
      message: `Duplicate id ${id}`,
      code: "BAD_REQUEST",
    });
  }

  const { input, path } = req.params;
  const type = req.method;

  const result = await callTRPCProcedure({
    router,
    path,
    getRawInput: async () => input,
    ctx,
    type,
    signal: undefined,
  });

  if (type !== "subscription") {
    if (isObservable(result)) {
      throw new TRPCError({
        code: "UNSUPPORTED_MEDIA_TYPE",
        message: `Cannot return an observable from a ${type} procedure with NUI`,
      });
    }

    respond({
      id: null,
      jsonrpc,
      result: {
        type: "data",
        data: result,
      },
    });
    return;
  }

  if (!isObservable(result)) {
    throw new TRPCError({
      message: `Subscription ${path} did not return an observable`,
      code: "INTERNAL_SERVER_ERROR",
    });
  }

  const unsubscribe = result.subscribe({
    next(value: any) {
      const message: TRPCResponseMessage = {
        id,
        jsonrpc,
        result: {
          type: "data",
          data: value,
        },
      };

      const transformed = transformTRPCResponse(router._def._config, message);

      // TODO: abstract
      SendNuiMessage(JSON.stringify(transformed));
    },
    complete() {
      subscriptions.get(id)?.unsubscribe();
      subscriptions.delete(id);

      const message: TRPCResponseMessage = {
        id,
        jsonrpc,
        result: {
          type: "stopped",
        },
      };

      const transformed = transformTRPCResponse(router._def._config, message);

      // TODO: abstract
      SendNuiMessage(JSON.stringify(transformed));
    },
  });
  subscriptions.set(id, unsubscribe);

  respond({
    id,
    jsonrpc,
    result: {
      type: "started",
    },
  });
}
