import {
  OperationResultEnvelope,
  TRPCClientError,
  TRPCLink,
} from "@trpc/client";
import { AnyRouter, CombinedDataTransformer } from "@trpc/server";
import { observable, Observer } from "@trpc/server/observable";
import { Request, Response } from "./schema";
import { nanoid } from "nanoid";

export type GenericLinkOptions = {
  start: (handle: ClientHandler) => Promise<void>;
  send: (req: Request) => Promise<Response>;
  transformer: CombinedDataTransformer;
};

type ClientHandler = (res: Response) => Promise<void>;

export function createGenericLink<TRouter extends AnyRouter>(
  opts: GenericLinkOptions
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
        const req: Request = {
          id,
          path: op.path,
          type: op.type,
          input: transformer.input.serialize(op.input),
        };

        subscriptions.set(req.id, observer);

        (async () => {
          const res = await send(req);
          await handler(res);

          if (res.type !== "data") return;
          observer.complete();
          subscriptions.delete(req.id);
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
