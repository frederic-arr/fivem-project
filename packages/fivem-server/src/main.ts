// import {
//   createEventBasedHandler,
//   rawToRequest,
// } from "@rpcore/fivem-shared/trpc/server";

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

on("weaponDamageEvent", (...args: any[]) => {
  console.log("weaponDamageEvent", JSON.stringify(args));
});

on("startProjectileEvent", (...args: any[]) => {
  console.log("startProjectileEvent", JSON.stringify(args));
});

console.log(GetPlayerPed("1"));
console.log(GiveWeaponToPed(GetPlayerPed("1"), GetHashKey("WEAPON_RPG"), 1, false, false));
