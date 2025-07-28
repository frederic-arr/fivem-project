import { observable } from "@trpc/server/observable";
import { publicProcedure, router } from "./trpc";
import { createNUIHandler } from "@rpcore/fivem-trpc/nui/server";
import z from "zod";

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

type Vec2 = [number, number];
type Vec3 = [number, number, number];

type PositionInfo = {
  px: number,
  py: number,
  pz: number,
  vx: number,
  vy: number,
  vz: number,
  heading: number,
}

const runtimeRouter = router({
  // playerPosition: publicProcedure.query(() => {
  //   const ped = PlayerPedId();
  //   const coords = GetEntityCoords(ped, false);
  //   const heading = GetEntityHeading(ped);
  //   return {
  //     x: coords[0],
  //     y: coords[1],
  //     z: coords[2],
  //     heading,
  //   };
  // }),
  // playerPos: publicProcedure.subscription((a) => {
  //   a.
  // }),
  playerPosition: publicProcedure.input(z.object()).subscription(() => {
    return observable<PositionInfo>((emit) => {
      const interval = setInterval(() => {
        const ped = PlayerPedId();
        const coords = GetEntityCoords(ped, false) as Vec3;
        const velocity = GetEntityVelocity(ped) as Vec3;;
        const heading = GetEntityHeading(ped);
        const position = {
          px: coords[0],
          py: coords[1],
          pz: coords[2],
          vx: velocity[0],
          vy: velocity[1],
          vz: velocity[2],
          heading,
        };


        emit.next(position);
      }, 50);

      return () => {
        console.log("rt.position.teardown");
        clearInterval(interval);
      };
    });
  }),
  // playerPosition: publicProcedure.subscription(async function* (opts) {
  //   while (true) {
  //     const ped = PlayerPedId();
  //     const coords = GetEntityCoords(ped, false) as [number, number, number];
  //     const heading = GetEntityHeading(ped);
  //     const position = {
  //       x: coords[0],
  //       y: coords[1],
  //       z: coords[2],
  //       heading,
  //     };

  //     yield position;
  //     await sleep(1000);
  //   }
  // }),
});

createNUIHandler({
  router: runtimeRouter,
  event: "fivem-runtime.rpcore.com+trpc",
});

async function spawnPlayer() {
  const x = 2851.12;
  const y = 1467.5;
  const z = 24.5554;

  const model = "mp_g_m_pros_01";
  RequestModel(model)
  while (!HasModelLoaded(model)) {
    await sleep(50);
  }

  SetPlayerModel(PlayerId(), model);
  SetModelAsNoLongerNeeded(model);
  RequestCollisionAtCoord(x, y, z);

  const ped = PlayerPedId();
  SetEntityCoordsNoOffset(ped, x, y, z, false, false, true);
  NetworkResurrectLocalPlayer(x, y, z, 0.0, 0, false);
  ClearPedTasksImmediately(ped);
  RemoveAllPedWeapons(ped, false);
  ClearPlayerWantedLevel(PlayerId());

  freezePlayer(PlayerId(), false);
  ShutdownLoadingScreen();
}

function freezePlayer(player: number, freeze: boolean) {
  SetPlayerControl(player, !freeze, 0);

  const ped = GetPlayerPed(player);
  SetEntityCollision(ped, !freeze, !freeze);
  FreezeEntityPosition(ped, freeze);
  SetPlayerInvincible(ped, freeze);
}

// spawnPlayer();

export type RuntimeRouter = typeof runtimeRouter;
