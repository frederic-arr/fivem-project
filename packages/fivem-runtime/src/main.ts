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

run(async () => {
  await spawnPlayer();
  // while (GetPlayerSwitchState() != 12) {
  //   await sleep(50);
  // }
  shutdownLoadingScreen();
  SetMaxWantedLevel(0);
  // console.log(PlayerPedId());
  GiveWeaponToPed(PlayerPedId(), GetHashKey("WEAPON_RPG"), 100, false, false);
  // StopAudioScenes();
  // StartAudioScene("MP_CCTV_SCENE");
  // console.log(GetEntityModel(GetVehiclePedIsIn(PlayerPedId(), false)))
  // var veh = GetVehiclePedIsIn(PlayerPedId(), false);
  // // SetVehicleHandlingField(veh, "CHandlingData", "vecInertiaMultiplier", [5.0, 5.0, 5.0])
  // SetVehicleHandlingFloat(veh, "CHandlingData", "fTractionCurveMax", 0.1)
  // SetVehicleHandlingFloat(veh, "CHandlingData", "fTractionCurveMin", 4.0)
  // console.log(GetVehicleHandlingInt(veh, "CHandlingData", "fLowSpeedTractionLossMult"))
  // MumbleSetServerAddress("127.0.0.1", 64738);

  // setTimeout(() => {
  // AnimpostfxStopAll();
  // await sleep(1);
  // AnimpostfxPlay("RemixDrone", 6000, false); // Pour "brouiller" les caméras
  // AnimpostfxPlay("PPFilter", 6000, false); // Drunk
  // AnimpostfxPlay("DMT_flight", 6000, false); // Drugged
  // AnimpostfxPlay("DeathFailOut", 6000, false); // Near death
  // AnimpostfxPlay("MP_job_load", 6000, false); // Near death
  // }, 2000);

  setInterval(() => {
    SendNuiMessage(
      JSON.stringify({
        eventName: "worker-event",
      })
    );
  }, 1000);
});

// HINT_CAM_SCENE // reduce audio by small
// MP_LOBBY_SCENE // reduce audio by *a lot*
// MP_MENU_SCENE // disables audio
