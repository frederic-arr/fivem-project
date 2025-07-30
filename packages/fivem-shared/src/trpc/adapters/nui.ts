import { AnyRouter, TRPCError } from "@trpc/server";
import {
  createGenericHandler,
  createGenericLink,
  GenericHandlerOptions,
  GenericLinkOptions,
  rawToRequest,
} from "./generic";
import { TRPCLink } from "@trpc/client";

const NUI_REQUEST = "trpc.nui.request";
const NUI_EVENT = "trpc.nui.event";

export type NUIHandlerOptions<TRouter extends AnyRouter> = {
  namespace: string;
} & Omit<GenericHandlerOptions<TRouter>, "start">;

export function createNUIHandler<TRouter extends AnyRouter>(
  opts: NUIHandlerOptions<TRouter>
) {
  return createGenericHandler({
    ...opts,
    start(handle) {
      RegisterNuiCallbackType(`${opts.namespace}.${NUI_REQUEST}`);
      on(
        `__cfx_nui:${opts.namespace}.${NUI_REQUEST}`,
        (raw: unknown, cb: (data: any) => void) => {
          try {
            const req = rawToRequest(opts.router, raw);
            handle(req, cb, (res) => {
              SendNuiMessage(
                JSON.stringify({
                  type: `${opts.namespace}.${NUI_EVENT}`,
                  res,
                })
              );
            });
          } catch (err) {
            console.log(err);
            if (err instanceof TRPCError) {
              // TODO: emitNet with the error
              return;
            }

            // TODO: emitNet with 500 error
          }
        }
      );
    },
  });
}

export type NUILinkOptions = {
  resource: string;
  namespace: string;
} & Omit<GenericLinkOptions, "send" | "start">;

export function createNUILink<TRouter extends AnyRouter>(
  opts: NUILinkOptions
): TRPCLink<TRouter> {
  return createGenericLink({
    ...opts,
    async send(req) {
      return await fetch(
        `https://${opts.resource}/${opts.namespace}.${NUI_REQUEST}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=UTF-8",
          },
          body: JSON.stringify(req),
        }
      ).then((res) => res.json());
    },
    start(handle) {
      function onMessage(ev: MessageEvent) {
        if (ev.origin !== "nui://game") return;
        if (typeof ev.data !== "object") return;
        if (ev.data.type !== `${opts.namespace}.${NUI_EVENT}`) return;

        console.log(ev.data.res.id);
        handle(ev.data.res);
      }

      window.addEventListener("message", onMessage);
    },
  });
}
