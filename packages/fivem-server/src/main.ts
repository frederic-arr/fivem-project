// import {
//   createEventBasedHandler,
//   rawToRequest,
// } from "@rpcore/fivem-shared/trpc/server";
import { publicProcedure, router } from "./trpc";
import { createENetHandler } from "@rpcore/fivem-shared/trpc/enet";

type User = {
  name: string;
};

const appRouter = router({
  userList: publicProcedure.query(() => {
    const users: User[] = [{ name: "Bob" }];
    return users;
  }),
});

createENetHandler({
  router: appRouter,
  namespace: "com.rpcore.fivem",
});

export type AppRouter = typeof appRouter;

// on(
//   "playerConnecting",
//   (
//     _playerName: string,
//     _setKickReason: (reason: string) => void,
//     deferrals: Deferrals,
//   ) => {
//     // console.log(playerName, source);
//     console.log(getPlayerIdentifiers(global.source));
//     console.log(getPlayerTokens(global.source));
//     console.log(GetPlayerEndpoint(`${global.source}`));
//     console.log(GetPlayerGuid(`${global.source}`));
//     console.log(GetPlayerName(`${global.source}`));
//     deferrals.handover({
//       authToken: "abcd-1234",
//     });
//   }
// );

// on(
//   "playerConnecting",
//   (...args: any[]) => {
//     console.log(args.length);
//     console.log(...args);
//   });

// interface Deferrals {
//   defer(): void;
//   done(failureReason?: string): void;
//   handover(data: { [key: string]: any }): void;
//   presentCard(card: string, cb?: (data: any, rawData: string) => void): void;
//   update(message: string): void;
// }
