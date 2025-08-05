// import {
//   createEventBasedHandler,
//   rawToRequest,
// } from "@rpcore/fivem-shared/trpc/server";

import { randomUUID } from "crypto";

const players = {};
const connecting: { [key: string] } = {};

on(
  "playerConnecting",
  (
    _playerName: string,
    _setKickReason: (reason: string) => void,
    deferrals: Deferrals
  ) => {
    console.log(JSON.stringify({ source }));
    // deferrals.defer();
    // const token = randomUUID();
    // // connecting[token] = source;
    // console.log(getPlayerIdentifiers(source));
    // console.log(getPlayerTokens(source));
    // console.log(GetPlayerEndpoint(`${source}`));
    // console.log(GetPlayerGuid(`${source}`));
    // console.log(GetPlayerName(`${source}`));
    // deferrals.handover({
    //   authToken: token,
    // });
  }
);

on("playerJoining", (oldId: string) => {
  console.log(JSON.stringify({ source, oldId }));
});

interface Deferrals {
  defer(): void;
  done(failureReason?: string): void;
  handover(data: { [key: string]: any }): void;
  presentCard(card: string, cb?: (data: any, rawData: string) => void): void;
  update(message: string): void;
}

on("weaponDamageEvent", (...args: any[]) => {
  console.log("weaponDamageEvent", JSON.stringify(args));
});

on("startProjectileEvent", (...args: any[]) => {
  console.log("startProjectileEvent", JSON.stringify(args));
});

console.log(GetPlayerPed("1"));
console.log(
  GiveWeaponToPed(GetPlayerPed("1"), GetHashKey("WEAPON_RPG"), 1, false, false)
);
