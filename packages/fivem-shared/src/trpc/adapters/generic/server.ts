import { AnyRouter, callTRPCProcedure, TRPCError } from "@trpc/server";
import { Request, request, Response } from "./schema";
import { isObservable, Unsubscribable } from "@trpc/server/observable";

export type EventBasedHandlerOptions<TRouter extends AnyRouter> = {
  router: TRouter;
  start: (handle: ServerHandler) => void | Promise<void>;
};

type ServerHandler = (
  req: unknown,
  respond: (res: unknown) => void | Promise<void>
) => Promise<void>;

export async function createEventBasedHandler<TRouter extends AnyRouter>(
  opts: EventBasedHandlerOptions<TRouter>
) {
  const { router, start } = opts;
  const subscriptions = new Map<string, Unsubscribable>();

  const handler: ServerHandler = async (raw, respond) => {
    const req = rawToRequest(opts.router, raw);
    if (req.type === "subscription.stop") {
      subscriptions.get(req.id)?.unsubscribe();
      subscriptions.delete(req.id);
      await respond(
        responseToRaw(router, {
          id: req.id,
          type: "stopped",
        })
      );
      return;
    }

    const { id, path, type, input } = req;
    const result = await callTRPCProcedure({
      router,
      path,
      getRawInput: async () => input,
      ctx: null,
      type,
      signal: undefined,
    });

    if (req.type === "subscription") {
      if (!isObservable(result)) {
        throw new TRPCError({
          code: "UNSUPPORTED_MEDIA_TYPE",
          message: `Cannot return an observable from a ${type} procedure with NUI`,
        });
      }

      const unsubscribe = result.subscribe({
        next(value) {
          respond(
            responseToRaw(router, {
              id: req.id,
              type: "data",
              data: value,
            })
          );
        },
        error(_err) {
          subscriptions.get(req.id)?.unsubscribe();
          subscriptions.delete(req.id);
          // TODO: emit error
          respond(
            responseToRaw(router, {
              id: req.id,
              type: "stopped",
            })
          );
        },
        complete() {
          subscriptions.get(req.id)?.unsubscribe();
          subscriptions.delete(req.id);
          respond(
            responseToRaw(router, {
              id: req.id,
              type: "stopped",
            })
          );
        },
      });

      subscriptions.set(req.id, unsubscribe);
      await respond(
        responseToRaw(router, {
          id: req.id,
          type: "started",
        })
      );
      return;
    }

    const res = responseToRaw(router, {
      id,
      type: "data",
      data: result,
    });

    await respond(res);
  };

  await start(handler);
}

function responseToRaw(router: AnyRouter, res: Response): unknown {
  return router._def._config.transformer.output.serialize(res);
}

export function rawToRequest(router: AnyRouter, raw: unknown): Request {
  try {
    const de = router._def._config.transformer.input.deserialize(raw);
    const req = request.safeParse(de);
    if (req.error) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: req.error.message,
      });
    }

    return req.data;
  } catch (err) {
    if (err instanceof TRPCError) throw err;

    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "An unknown error occured during deserialization",
    });
  }
}
