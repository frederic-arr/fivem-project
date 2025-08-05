import { randomUUID } from "crypto";
import { publicProcedure, router } from "./trpc";
import * as z from "zod";
import { prisma } from "./prisma";
import { GameSessionStatus } from "./generated/prisma";

const appRouter = router({
  game: {
    session: {
      init: publicProcedure
        .input(
          z.object({
            tempId: z.number().int().positive(),
            identifiers: z.array(z.string()),
            tokens: z.array(z.string()),
            endpoint: z.string(),
            guid: z.string(),
            name: z.string(),
          })
        )
        .mutation(async ({ input }) => {
          const now = new Date();
          const session = await prisma.$transaction(async (tx) => {
            const existingSession = await tx.gameSession.findFirst({
              where: {
                OR: [
                  {
                    tempId: input.tempId,
                  },
                  {
                    // TODO: Check playerId
                  },
                ],
                validFrom: {
                  lte: now,
                },
                validUntil: {
                  gte: now,
                },
              },
            });

            if (existingSession !== null) throw new Error();
            return await prisma.gameSession.create({
              data: {
                status: GameSessionStatus.INITIALIZED,
                tempId: input.tempId,
                validFrom: now,
                // validUntil: now, // TOOD: Valid until now + 1mn
              },
            });
          });

          return {
            id: session.game_session_id,
          };
        }),
      activate: publicProcedure
        .input(
          z.object({
            tempId: z.number(),
            netId: z.number(),
            id: z.string(),
          })
        )
        .mutation(async ({ input }) => {
          // TODO: Validate that there's no active connection with the same tempId
          // TODO: Validate that there's no active connection with the same netId
          await prisma.$transaction(async (tx) => {
            const session = await tx.gameSession.findUniqueOrThrow({
              where: {
                game_session_id: input.id,
                tempId: input.tempId,
                netId: null,
                status: GameSessionStatus.INITIALIZED,
              },
            });

            await tx.gameSession.update({
              where: {
                game_session_id: session.game_session_id,
              },
              data: {
                status: GameSessionStatus.ACTIVATED,
                netId: session.netId,
              },
            });
          });
        }),
      authorize: publicProcedure
        .input(
          z.object({
            id: z.string(),
          })
        )
        .mutation(async ({ input }) => {
          await prisma.$transaction(async (tx) => {
            const session = await tx.gameSession.findUniqueOrThrow({
              where: {
                game_session_id: input.id,
                status: GameSessionStatus.ACTIVATED,
              },
            });

            await tx.gameSession.update({
              where: {
                game_session_id: session.game_session_id,
              },
              data: {
                status: GameSessionStatus.ACTIVATED,
              },
            });
          });
        }),
    },
  },
});
