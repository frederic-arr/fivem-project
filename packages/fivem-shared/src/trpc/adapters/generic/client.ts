import {
  OperationResultEnvelope,
  TRPCClientError,
  TRPCLink,
} from "@trpc/client";
import { AnyRouter, CombinedDataTransformer } from "@trpc/server";
import { observable, Observer } from "@trpc/server/observable";
import { Request, Response } from "./schema";
import { nanoid } from "nanoid";

export type EventBasedLinkOptions = {
  start: (handle: ClientHandler) => void;
  send: (req: Request) => Promise<void | Response>;
  transformer: CombinedDataTransformer;
};

type ClientHandler = (res: Response) => Promise<void>;

export function createEventBasedLink<TRouter extends AnyRouter>(
  opts: EventBasedLinkOptions
): TRPCLink<TRouter> {
  const { start, send, transformer } = opts;
  const subscriptions = new Map<
    string,
    Observer<
      OperationResultEnvelope<unknown, TRPCClientError<TRouter>>,
      TRPCClientError<TRouter>
    >
  >();

  const handler: ClientHandler = async (res) => {
    const observer = subscriptions.get(res.id);
    if (observer === undefined) return;

    switch (res.type) {
      case "started": {
        observer.next({
          result: {
            type: "started",
            // test
          },
        });
        break;
      }
      case "stopped": {
        observer.next({
          result: {
            type: "stopped",
          },
        });
        subscriptions.delete(res.id);
        break;
      }
      case "data": {
        observer.next({
          result: {
            type: "data",
            data: res.data,
          },
        });
        break;
      }
      case "error": {
        // TODO
        subscriptions.delete(res.id);
        break;
      }
    }
  };

  start(handler);

  return () => {
    return ({ op }) => {
      return observable((observer) => {
        const id = nanoid();
        subscriptions.set(id, observer);

        (async () => {
          const req: Request = {
            id,
            path: op.path,
            type: op.type,
            input: transformer.input.serialize(op.input),
          };

          const res = await send(req);
          if (res === undefined) return;
          handler(res);

          if (res.type !== "data") return;
          observer.complete();
          subscriptions.delete(id);
        })();
      });
    };
  };
}

// createEventBasedLink({
//   send(req) {
//     fetch
//   },
// });
