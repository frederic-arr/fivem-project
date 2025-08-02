import { isNuiBaseEvent } from "../nui";
import { LOADINGSCREEN_RUNTIME_INIT_EVENT, LOADINGSCREEN_RUNTIME_READY_EVENT } from "../settings";

/**
 * Triggered when the loading progress percentage is updated.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/loadProgress | FiveM Documentation}
 */
export interface LoadProgress {
  /** The event name. */
  readonly eventName: "loadProgress";

  /** The total loading percentage as a fraction from 0 to 1 (inclusive). */
  readonly loadFraction: number;
}

/**
 * Triggered to log the initialization of resources.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/onLogLine | FiveM Documentation}
 */
export interface OnLogLine {
  /** The event name. */
  readonly eventName: "onLogLine";

  /** The log message. */
  readonly message: string;
}

/**
 * Triggered when data file entries are incoming.
 *
 * Several `onDataFileEntry` events will be triggered after this, and
 * a `endDataFileEntries` event will be triggered after the given data
 * files entries are done.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/startDataFileEntries | FiveM Documentation}
 */
export interface StartDataFileEntries {
  /** The event name. */
  readonly eventName: "startDataFileEntries";

  /** The amount of data file entries incoming. */
  readonly count: number;
}

/**
 * Triggered when a data file entry occurred, as either a result of `startDataFileEntries` or `initFunctionInvoking`.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/onDataFileEntry | FiveM Documentation}
 */
export interface OnDataFileEntry {
  /** The event name. */
  readonly eventName: "onDataFileEntry";

  /** The name of the data file entry. */
  readonly name: string;

  /** The type of the data file entry. */
  readonly type: number;

  /** Whether this data file entry is new. */
  readonly isNew: boolean;
}

/**
 * Triggered when a map load function was called, either by itself or as a result of `onDataFileEntry`.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/performMapLoadFunction | FiveM Documentation}
 */
export interface PerformMapLoadFunction {
  /** The event name. */
  readonly eventName: "performMapLoadFunction";

  /** The map index. */
  readonly idx: number;
}

/**
 * Triggered when data file entries have ended, after the `startDataFileEntries` event and several `onDataFileEntry` events.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/endDataFileEntries | FiveM Documentation}
 */
export interface EndDataFileEntries {
  /** The event name. */
  readonly eventName: "endDataFileEntries";
}

/**
 * Triggered when init functions are about to be invoked.
 *
 * `startInitFunctionOrder` will be triggered after this with additional info,
 * in turn triggering multiple `initFunctionInvoking` and in turn
 * `initFunctionInvoked` triggers. After the init functions were invoked,
 * `startInitFunctionOrder` will be triggered again with additional functions,
 * or `endInitFunction` will be triggered, finalizing the process.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/startInitFunction | FiveM Documentation}
 */
export interface StartInitFunction {
  /** The event name. */
  readonly eventName: "startInitFunction";

  /** The type of init functions to be invoked. */
  readonly type: string;
}

/**
 * Triggered after `startInitFunction`, with additional data. May be triggered
 * multiple times under the same init function type, but with a different order value.
 *
 * Several `initFunctionInvoking` and in turn `initFunctionInvoked` events will be
 * triggered after this. After the init functions were invoked, `startInitFunctionOrder`
 * may be triggered again with additional functions, or `endInitFunction` will be
 * triggered, finalizing the process.
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/startInitFunctionOrder | FiveM Documentation}
 */
export interface StartInitFunctionOrder {
  /** The event name. */
  readonly eventName: "startInitFunctionOrder";

  /** The type of init functions to be invoked. */
  readonly type: string;

  /** The order of the init functions to be invoked. */
  readonly order: number;

  /** The amount of init function to be invoked. */
  readonly count: number;
}

/**
 * Triggered when an init function is being invoked, as a result of `startInitFunctionOrder`.
 *
 * Several `onDataFileEntry` may be triggered after this. After the init function finishes
 * invoking, `initFunctionInvoked` will be triggered.
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/initFunctionInvoking | FiveM Documentation}
 */
export interface InitFunctionInvoking {
  /** The event name. */
  readonly eventName: "initFunctionInvoking";
  /** The type of init function being invoked. */
  readonly type: string;

  /** The name of the init function. */
  readonly name: string;

  /** The index of the init function. */
  readonly idx: number;
}

/**
 * Triggered after an init function was invoked, after `initFunctionInvoking`.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/initFunctionInvoked | FiveM Documentation}
 */
export interface InitFunctionInvoked {
  /** The event name. */
  readonly eventName: "initFunctionInvoked";

  /** The type of init function that was invoked. */
  readonly type: string;

  /** The name of the init function. */
  readonly name: string;
}

/**
 * Triggered when init functions completed invoking, finalizing the `startInitFunction` event process.
 *
 * {@link https://docs.fivem.net/docs/scripting-manual/nui-development/loading-screens/endInitFunction | FiveM Documentation}
 */
export interface EndInitFunction {
  /** The event name. */
  readonly eventName: "endInitFunction";

  /** The type of init functions that finished invoking. */
  readonly type: string;
}

export interface CustomRuntimeReady {
  /** The event name. */
  readonly eventName: typeof LOADINGSCREEN_RUNTIME_READY_EVENT;
}

export interface CustomRuntimeInit {
  /** The event name. */
  readonly eventName: typeof LOADINGSCREEN_RUNTIME_INIT_EVENT;
}

export type LoadingScreenEvent =
  | LoadProgress
  | OnLogLine
  | StartDataFileEntries
  | OnDataFileEntry
  | PerformMapLoadFunction
  | EndDataFileEntries
  | StartInitFunction
  | StartInitFunctionOrder
  | InitFunctionInvoking
  | InitFunctionInvoked
  | EndInitFunction
  | CustomRuntimeInit
  | CustomRuntimeReady;

export function isNuiLoadscreenEvent(
  ev: MessageEvent
): ev is MessageEvent<LoadingScreenEvent> {
  if (!isNuiBaseEvent(ev)) return false;

  const events = [
    "loadProgress",
    "onLogLine",
    "startDataFileEntries",
    "onDataFileEntry",
    "performMapLoadFunction",
    "endDataFileEntries",
    "startInitFunction",
    "startInitFunctionOrder",
    "initFunctionInvoking",
    "initFunctionInvoked",
    "endInitFunction",
    LOADINGSCREEN_RUNTIME_INIT_EVENT,
    LOADINGSCREEN_RUNTIME_READY_EVENT,
  ];

  return events.includes(ev.data.eventName);
}
