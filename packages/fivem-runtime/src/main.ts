import { observable } from "@trpc/server/observable";
import { publicProcedure, router } from "./trpc";
import { createNUIHandler } from "@rpcore/fivem-trpc/nui/server";

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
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
  playerPosition: publicProcedure.subscription(() => {
    return observable((emit) => {
      const interval = setInterval(() => {
        const ped = PlayerPedId();
        const coords = GetEntityCoords(ped, false) as [number, number, number];
        const heading = GetEntityHeading(ped);
        const position = {
          x: coords[0],
          y: coords[1],
          z: coords[2],
          heading,
        };

        console.log("update position");
        emit.next(position);
      }, 1000);

      return () => {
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

function spawnPlayer() {
  const x = 2851.12;
  const y = 1467.5;
  const z = 24.5554;

  // const model = RequestModel
}

export type RuntimeRouter = typeof runtimeRouter;
