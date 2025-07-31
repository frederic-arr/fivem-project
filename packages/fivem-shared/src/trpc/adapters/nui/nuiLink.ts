import { TRPCClientError, TRPCLink } from "@trpc/client";
import type { AnyRouter } from "@trpc/server";
import { observable } from "@trpc/server/observable";
import { NUI_REQUEST, Request, response } from "./schema";
import { nanoid } from "nanoid";

export type NUILinkOptions = {
  resource: string;
  namespace: string;
};

export function nuiLink<TRouter extends AnyRouter>(
  opts: NUILinkOptions
): TRPCLink<TRouter> {
  return () => {
    return ({ op }) => {
      return observable((observer) => {
        const { path, input, type } = op;
        if (type === "subscription") {
          observer.error(
            TRPCClientError.from(
              new Error(
                "Subscriptions are unsupported by `nuiLink` - use `nuiSubscriptionLink`"
              )
            )
          );
          return;
        }

        const id = nanoid();
        const req: Request = {
          id,
          path: path,
          type: type,
          input: input,
        };

        fetch(`https://${opts.resource}/${opts.namespace}.${NUI_REQUEST}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=UTF-8",
          },
          body: JSON.stringify(req),
        })
          .then((res) => res.json())
          .then((_res) => {
            const res = response.parse(_res); // TODO: PERFORMANCE: assume server never sends bad data?
            if (res.type === "error") {
              observer.error(
                TRPCClientError.from({
                  error: {
                    code: res.code,
                    message: res.message,
                  },
                  message: res.message,
                })
              );
              return;
            }

            if (res.type !== "data") {
              throw new Error(
                `Got subscription response type (${res.type}) for non-subscription request`
              );
            }

            observer.next({
              result: {
                type: "data",
                data: res.data,
              },
            });
            observer.complete();
          })
          .catch((cause) => {
            observer.error(TRPCClientError.from(cause));
          });

        return () => {
          // noop
        };
      });
    };
  };
}
