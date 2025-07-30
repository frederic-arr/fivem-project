import { AnyRouter, TRPCError } from "@trpc/server";
import {
  createGenericHandler,
  createGenericLink,
  GenericHandlerOptions,
  GenericLinkOptions,
  rawToRequest,
} from "./generic";
import { TRPCLink } from "@trpc/client";

export type ENetHandlerOptions<TRouter extends AnyRouter> = {
  namespace: string;
} & Omit<GenericHandlerOptions<TRouter>, "start">;

export function createENetHandler<TRouter extends AnyRouter>(
  opts: ENetHandlerOptions<TRouter>
) {
  createGenericHandler({
    ...opts,
    start(handle) {
      onNet(`${opts.namespace}.enet.trpc.request`, (raw: unknown) => {
        const answerTo = source;
        try {
          const req = rawToRequest(opts.router, raw);
          if (req.type === "subscription") {
            handle(req, (res) => {
              emitNet(`${opts.namespace}.enet.trpc.event`, answerTo, res);
            });
            return;
          }

          handle(req, (res) => {
            emitNet(`${opts.namespace}.enet.trpc.response`, answerTo, res);
          });
        } catch (err) {
          console.log(err);
          if (err instanceof TRPCError) {
            // TODO: emitNet with the error
            return;
          }

          // TODO: emitNet with 500 error
        }
      });
    },
  });
}

export type ENetLinkOptions = {
  namespace: string;
} & Omit<GenericLinkOptions, "send" | "start">;

export function createENetLink<TRouter extends AnyRouter>(
  opts: ENetLinkOptions
): TRPCLink<TRouter> {
  return createGenericLink({
    ...opts,
    async send(req) {
      emitNet(`${opts.namespace}.enet.trpc.request`, req);
    },
    start(handle) {
      onNet(`${opts.namespace}.enet.trpc.response`, handle);
      onNet(`${opts.namespace}.enet.trpc.event`, handle);
    },
  });
}
