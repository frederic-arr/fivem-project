import { initTRPC } from "@trpc/server";
import { getPlayerPositionInfo } from "./utils";

const t = initTRPC.create();

const router = t.router;
const publicProcedure = t.procedure;

export const runtimeRouter = router({
  currentPlayerPosition: publicProcedure.query(getPlayerPositionInfo),
});

export type RuntimeRouter = typeof runtimeRouter;
