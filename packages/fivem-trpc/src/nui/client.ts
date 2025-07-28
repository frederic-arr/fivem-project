import {
  OperationResultEnvelope,
  TRPCClientError,
  TRPCLink,
} from "@trpc/client";
import {
  getTransformer,
  TransformerOptions,
} from "@trpc/client/unstable-internals";
import { AnyRouter } from "@trpc/server";
import { observable, Observer } from "@trpc/server/observable";
import {
  inferClientTypes,
  tracked,
  transformResult,
  TRPCClientOutgoingMessage,
} from "@trpc/server/unstable-core-do-not-import";
import { run } from "./utils";
import { nanoid } from "nanoid/non-secure";

export type NUILinkOptions<TRouter extends AnyRouter> = {
  resource: string;
  event: string;
} & TransformerOptions<inferClientTypes<TRouter>>;

export function nuiLink<TRouter extends AnyRouter>(
  opts: NUILinkOptions<TRouter>
): TRPCLink<TRouter> {
  const { resource, event } = opts;
  const transformer = getTransformer(opts.transformer);
  const subscriptions = new Map<
    string,
    Observer<
      OperationResultEnvelope<unknown, TRPCClientError<TRouter>>,
      TRPCClientError<TRouter>
    >
  >();

  window.addEventListener("message", (ev) => {
    if (ev.origin !== "nui://game") return;
    if (typeof ev.data !== "object") return;
    if (typeof ev.data.id !== "string") return;
    if (ev.data.jsonrpc !== "2.0") return;

    const observer = subscriptions.get(ev.data.id);
    if (observer === undefined) {
      // TODO: Handle
      return;
    }

    const transformed = transformResult(ev.data, transformer.output);
    if (!transformed.ok) {
      observer.error(TRPCClientError.from(transformed.error));
      return;
    }

    switch (transformed.result.type) {
      case "data": {
        observer.next({
          result: transformed.result,
        });
        break;
      }

      case "started": {
        break;
      }

      case "stopped": {
        observer.complete();
        subscriptions.delete(ev.data.id);
        break;
      }
    }
  });

  return () => {
    return ({ op }) => {
      return observable((observer) => {
        const id = nanoid();
        run(async () => {
          const msg: TRPCClientOutgoingMessage = {
            id,
            jsonrpc: "2.0",
            method: op.type,
            params: {
              input: transformer.input.serialize(op.input),
              path: op.path,
            },
          };

          const res = await fetch(`https://${resource}/${event}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json; charset=UTF-8",
            },
            body: JSON.stringify(msg),
          }).then((res) => res.json());

          const transformed = transformResult(res, transformer.output);
          if (!transformed.ok) {
            observer.error(TRPCClientError.from(transformed.error));
            return;
          }

          observer.next({
            result: transformed.result,
          });

          if (op.type === "subscription") subscriptions.set(id, observer);
          else observer.complete();
        });

        return async () => {
          const msg: TRPCClientOutgoingMessage = {
            id,
            jsonrpc: "2.0",
            method: "subscription.stop",
          };

          await fetch(`https://${resource}/${event}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json; charset=UTF-8",
            },
            body: JSON.stringify(msg),
          }).then((res) => res.json());

          observer.complete();
          subscriptions.delete(id);
        };
      });
    };
  };
}
