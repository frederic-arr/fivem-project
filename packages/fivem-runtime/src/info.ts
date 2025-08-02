import { Vec3 } from "@rpcore/fivem-shared";

class Ped {
  constructor(public readonly id: number) {}
}

export function getInfo() {
  const player = PlayerId();
  const ped = PlayerPedId();

  const position = GetEntityCoords(ped, false) as Vec3;
  const velocity = GetEntityVelocity(ped) as Vec3;
  const heading = GetEntityHeading(ped);
  const health = GetEntityHealth(ped);
  const isTalking = MumbleIsPlayerTalking(player);
}

function getPositionInfo(ped: Ped) {

}
