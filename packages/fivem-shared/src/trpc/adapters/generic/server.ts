import { AnyRouter, callTRPCProcedure, TRPCError } from "@trpc/server";
import { Request, request, Response } from "./schema";

export type GenericHandlerOptions<TRouter extends AnyRouter> = {
  router: TRouter;
  start: (handle: ServerHandler) => Promise<void>;
};

type ServerHandler = (
  req: unknown,
  respond: (res: unknown) => void | Promise<void>,
  notify: (res: unknown) => void | Promise<void>
) => Promise<void>;

export async function createGenericHandler<TRouter extends AnyRouter>(
  opts: GenericHandlerOptions<TRouter>
) {
  const { router, start } = opts;

  const handler: ServerHandler = async (raw, _respond, _notify) => {
    const respond = (res: Response) => {
      const _res = responseToRaw(router, res);
      return _respond(_res);
    };

    const notify = (res: Response) => {
      const _res = responseToRaw(router, res);
      return _notify(_res);
    };

    const req = rawToRequest(opts.router, raw);
    if (req.type !== "query" && req.type !== "mutation")
      throw new Error("not implemented");

    const { id, path, type, input } = req;
    const result = await callTRPCProcedure({
      router,
      path,
      getRawInput: async () => input,
      ctx: null,
      type,
      signal: undefined,
    });

    await respond({
      id,
      type: "data",
      data: result,
    });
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
