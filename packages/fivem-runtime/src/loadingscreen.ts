import { sleep } from "@rpcore/fivem-shared";
import { CustomRuntimeReady } from "@rpcore/fivem-shared/loadscreen";
import {
  LOADINGSCREEN_FADEOUT_DURATION,
  LOADINGSCREEN_RUNTIME_READY_EVENT,
} from "@rpcore/fivem-shared/settings";

export async function shutdownLoadingScreen() {
  SendLoadingScreenMessage(
    JSON.stringify({
      eventName: LOADINGSCREEN_RUNTIME_READY_EVENT,
    } as CustomRuntimeReady)
  );

  // StopAudioScene("MP_LEADERBOARD_SCENE");
  // BusyspinnerOff();
  // PauseMenuDisableBusyspinner(true);
  await sleep(LOADINGSCREEN_FADEOUT_DURATION);
  ShutdownLoadingScreen();
  ShutdownLoadingScreenNui();
  DoScreenFadeIn(LOADINGSCREEN_FADEOUT_DURATION);
}
