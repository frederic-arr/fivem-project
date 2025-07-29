import { AnyRouter, callTRPCProcedure, TRPCError } from "@trpc/server";
import {
  object,
  string,
  discriminatedUnion,
  literal,
  unknown,
  z,
  type infer as ZodInfer,
} from "zod/v4";

const query = object({
  id: string(),
  path: string(),
  type: literal("query"),
  input: unknown(),
});

const mutation = object({
  id: string(),
  path: string(),
  type: literal("mutation"),
  input: unknown(),
});

const subscription = object({
  id: string(),
  path: string(),
  type: literal("subscription"),
  input: unknown(),
});

const stopSubscription = object({
  id: string(),
  path: string(),
  type: literal("subscription.stop"),
});

const request = z.discriminatedUnion("type", [
  query,
  mutation,
  subscription,
  stopSubscription,
]);

type Request = ZodInfer<typeof request>;

type Handler = (req: Request, respond: (res: unknown) => void) => Promise<void>;

type EventBasedHandlerOptions<TRouter extends AnyRouter> = {
  router: TRouter;
  start: (handle: Handler) => void;
};

export function createEventBasedHandler<TRouter extends AnyRouter>(
  opts: EventBasedHandlerOptions<TRouter>
) {
  const { router, start } = opts;
  const handler: Handler = async (req, respond) => {
    if (req.type !== "query") return;

    const { id, path, type, input } = req;
    const result = await callTRPCProcedure({
      router,
      path,
      getRawInput: async () => input,
      ctx: null,
      type,
      signal: undefined,
    });

    respond({
      id,
      type: "data",
      data: result,
    });
  };

  start(handler);
}

export function rawToRequest(raw: unknown): Request {
  try {
    if (typeof raw !== "object") {
      if (typeof raw !== "string") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Event data must be a string",
        });
      }

      raw = JSON.parse(raw);
    }

    const req = request.safeParse(raw);
    if (req.error) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: req.error.message,
      });
    }

    return req.data;
  } catch (err) {
    if (err instanceof TRPCError) throw err;

    if (err instanceof SyntaxError) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Event data must be a valid JSON string",
      });
    }

    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "An unknown error occured during deserialization",
    });
  }
}
