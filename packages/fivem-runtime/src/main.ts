import { publicProcedure, router } from "./trpc";
import { createNUIHandler } from "@rpcore/fivem-shared/trpc/nui";
import { Vec3, sleep, PubSub } from "@rpcore/fivem-shared";
import { observable } from "@trpc/server/observable";

type PositionInfo = {
  // px: number;
  // py: number;
  // pz: number;
  // vx: number;
  // vy: number;
  // vz: number;
  heading: number;
};

// const playerPositionPubSub = new PubSub<PositionInfo>();
// setInterval(() => {
//   console.log(new Date().toISOString(), "streamPlayerPosition.interval");
//   const ped = PlayerPedId();
//   // const coords = GetEntityCoords(ped, false) as Vec3;
//   // const velocity = GetEntityVelocity(ped) as Vec3;
//   const heading = GetEntityHeading(ped);
//   const position = {
//     // px: coords[0],
//     // py: coords[1],
//     // pz: coords[2],
//     // vx: velocity[0],
//     // vy: velocity[1],
//     // vz: velocity[2],
//     heading,
//   };

//   playerPositionPubSub.publish(position);
// }, 1000);

const runtimeRouter = router({
  currentPlayerPosition: publicProcedure.query(() => {
    const ped = PlayerPedId();
    const coords = GetEntityCoords(ped, false);
    const heading = GetEntityHeading(ped);
    return {
      x: coords[0],
      y: coords[1],
      z: coords[2],
      heading,
    };
  }),

  streamPlayerPosition: publicProcedure.subscription(() => {
    console.log("streamPlayerPosition.setup");
    return observable<PositionInfo>((observer) => {
      console.log("streamPlayerPosition.observable");
      const interval = setInterval(() => {
        console.log("streamPlayerPosition.interval");
        const ped = PlayerPedId();
        const heading = GetEntityHeading(ped);
        const position = {
          heading,
        };

        observer.next(position);
      }, 1000);

      return () => {
        console.log("streamPlayerPosition.teardown");
        clearInterval(interval);
      };
    });
  }),

  streamPlayerPosition2: publicProcedure.subscription(() => {
    return playerPositionPubSub.subscribe();
  }),
});

async function spawnPlayer() {
  const x = 2851.12;
  const y = 1467.5;
  const z = 24.5554;

  const model = "mp_g_m_pros_01";
  RequestModel(model);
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
  ShutdownLoadingScreenNui();
  ShutdownLoadingScreen();
}

function freezePlayer(player: number, freeze: boolean) {
  SetPlayerControl(player, !freeze, 0);

  const ped = GetPlayerPed(player);
  SetEntityCollision(ped, !freeze, !freeze);
  FreezeEntityPosition(ped, freeze);
  SetPlayerInvincible(ped, freeze);
}

SendLoadingScreenMessage(JSON.stringify("runtimeReady"));
spawnPlayer();

createNUIHandler({
  router: runtimeRouter,
  namespace: "com.rpcore.fivem.runtime",
});

export type RuntimeRouter = typeof runtimeRouter;
