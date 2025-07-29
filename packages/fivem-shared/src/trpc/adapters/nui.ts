import { AnyRouter, TRPCError } from "@trpc/server";
import {
  createEventBasedHandler,
  createEventBasedLink,
  EventBasedHandlerOptions,
  EventBasedLinkOptions,
  rawToRequest,
} from "./generic";
import { TRPCLink } from "@trpc/client";

export type NUIHandlerOptions<TRouter extends AnyRouter> = {
  namespace: string;
} & Omit<EventBasedHandlerOptions<TRouter>, "start">;

export function createNUIHandler<TRouter extends AnyRouter>(
  opts: NUIHandlerOptions<TRouter>
) {
  return createEventBasedHandler({
    ...opts,
    start(handle) {
      RegisterNuiCallbackType(`${opts.namespace}.nui.trpc.request`);
      on(
        `__cfx_nui:${opts.namespace}.nui.trpc.request`,
        (raw: unknown, cb: (data: any) => void) => {
          try {
            const req = rawToRequest(opts.router, raw);
            if (req.type === "subscription") {
              handle(req, (res) => {
                SendNuiMessage(
                  JSON.stringify({
                    type: `${opts.namespace}.nui.trpc.event`,
                    res,
                  })
                );
              });
              return;
            }

            handle(req, cb);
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
} & Omit<EventBasedLinkOptions, "send" | "start">;

export function createNUILink<TRouter extends AnyRouter>(
  opts: NUILinkOptions
): TRPCLink<TRouter> {
  return createEventBasedLink({
    ...opts,
    async send(req) {
      return await fetch(
        `https://${opts.resource}/${opts.namespace}.nui.trpc.request`,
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
        if (ev.data.type !== `${opts.namespace}.nui.trpc.event`) return;

        console.log(ev.data.res.id);
        handle(ev.data.res);
      }

      window.addEventListener("message", onMessage);
    },
  });
}
