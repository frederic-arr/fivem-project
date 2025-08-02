import { runtimeRouter } from "./trpc";
import { createNUIHandler } from "@rpcore/fivem-shared/trpc/nui";
import { run, sleep } from "@rpcore/fivem-shared";
import { shutdownLoadingScreen } from "./loadingscreen";
import { getPlayerPositionInfo, spawnPlayer } from "./utils";
import { NAMESPACE } from "@rpcore/fivem-shared/settings";
import { AUDIO_SCENES } from "./scenes";

createNUIHandler({
  router: runtimeRouter,
  namespace: NAMESPACE,
});

// function bench() {
//   let sum = 0;
//   for (let i = 0; i < 1e8; i++) {
//     sum += i * i;
//   }
//   return sum;
// }

// setTimeout(() => {
//   for (let i = 0; i < 100; i++) {
//     console.log("Warming up", i, bench());
//   }

//   console.time("bench");
//   bench();
//   console.timeEnd("bench");
// }, 2000);

run(async () => {
  // await spawnPlayer();
  // while (GetPlayerSwitchState() != 12) {
  //   await sleep(50);
  // }
  // shutdownLoadingScreen();
  // StopAudioScenes();
  // StartAudioScene("MP_CCTV_SCENE");
  // console.log(GetEntityModel(GetVehiclePedIsIn(PlayerPedId(), false)))
  // var veh = GetVehiclePedIsIn(PlayerPedId(), false);
  // // SetVehicleHandlingField(veh, "CHandlingData", "vecInertiaMultiplier", [5.0, 5.0, 5.0])
  // SetVehicleHandlingFloat(veh, "CHandlingData", "fTractionCurveMax", 0.1)
  // SetVehicleHandlingFloat(veh, "CHandlingData", "fTractionCurveMin", 4.0)
  // console.log(GetVehicleHandlingInt(veh, "CHandlingData", "fLowSpeedTractionLossMult"))
  // MumbleSetServerAddress("127.0.0.1", 64738);
});

// HINT_CAM_SCENE // reduce audio by small
// MP_LOBBY_SCENE // reduce audio by *a lot*
// MP_MENU_SCENE // disables audio
