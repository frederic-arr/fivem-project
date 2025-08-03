export interface NuiEvent {
  eventName: string;
}

export function isNuiBaseEvent(ev: MessageEvent): ev is MessageEvent<NuiEvent> {
  if (ev.origin !== "nui://game") return false;
  if (typeof ev.data !== "object") return false;
  if (typeof ev.data.eventName !== "string") return false;

  return true;
}

export * from "./loadscreen";
