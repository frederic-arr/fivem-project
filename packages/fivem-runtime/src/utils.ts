import { sleep, Vec3 } from "@rpcore/fivem-shared";

export type PositionInfo = {
  px: number;
  py: number;
  pz: number;
  vx: number;
  vy: number;
  vz: number;
  heading: number;
};

export function getPlayerPositionInfo(): PositionInfo {
  const ped = PlayerPedId();
  const coords = GetEntityCoords(ped, false) as Vec3;
  const velocity = GetEntityVelocity(ped) as Vec3;
  const heading = GetEntityHeading(ped);
  return {
    px: coords[0],
    py: coords[1],
    pz: coords[2],
    vx: velocity[0],
    vy: velocity[1],
    vz: velocity[2],
    heading,
  };
}

export async function spawnPlayer(
  model: string = "mp_g_m_pros_01",
  position = { x: 2749.02, y: 1392.71, z: 24.5554, heading: 0 },
  invincibilityTime = 0
) {
  const { x, y, z, heading } = position;
  // while (GetPlayerSwitchState() != 5) {
  //   await sleep(50);
  // }

  RequestModel(model);
  while (!HasModelLoaded(model)) {
    await sleep(50);
  }

  SetPlayerModel(PlayerId(), model);
  SetModelAsNoLongerNeeded(model);
  RequestCollisionAtCoord(x, y, z);
  const ped = PlayerPedId();
  SetEntityCoordsNoOffset(ped, x, y, z, false, false, true);
  NetworkResurrectLocalPlayer(x, y, z, heading, invincibilityTime, false);
  ClearPedTasksImmediately(ped);
  // RemoveAllPedWeapons(ped, false);
  ClearPlayerWantedLevel(PlayerId());
  freezePlayer(PlayerId(), false);
}

export function freezePlayer(player: number, freeze: boolean) {
  SetPlayerControl(player, !freeze, 0);

  const ped = GetPlayerPed(player);
  SetEntityCollision(ped, !freeze, !freeze);
  FreezeEntityPosition(ped, freeze);
  SetPlayerInvincible(ped, freeze);
}
