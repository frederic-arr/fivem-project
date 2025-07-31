import { AnyRouter, callTRPCProcedure, TRPCError } from "@trpc/server";
import { NUI_REQUEST, request, Response } from "./schema";

export type NUIHandlerOptions<TRouter extends AnyRouter> = {
  router: TRouter;
  namespace: string;
};

export function createNUIHandler<TRouter extends AnyRouter>(
  opts: NUIHandlerOptions<TRouter>
) {
  RegisterNuiCallbackType(`${opts.namespace}.${NUI_REQUEST}`);
  on(
    `__cfx_nui:${opts.namespace}.${NUI_REQUEST}`,
    async (raw: unknown, cb: (data: any) => void) => {
      let req;
      try {
        req = request.parse(raw);
        if (req.type !== "query" && req.type !== "mutation") {
          throw new TRPCError({
            code: "METHOD_NOT_SUPPORTED",
            message: `Subscriptions are not supported`,
          });
        }

        const { id, path, type, input } = req;
        const data = await callTRPCProcedure({
          router: opts.router,
          path,
          getRawInput: async () => input,
          ctx: null,
          type,
          signal: undefined,
        });

        const res: Response = {
          id,
          type: "data",
          data,
        };

        cb(res);
      } catch (cause) {
        if (!(cause instanceof TRPCError)) {
          cause = new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            cause,
          });
        }

        const res: Response = {
          id: req === undefined ? "<error>" : req.id,
          type: "error",
          code: (cause as TRPCError).code,
          message: (cause as TRPCError).message,
        };
        cb(res);
      }
    }
  );
}
