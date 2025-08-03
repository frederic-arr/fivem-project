import { browser } from "$app/environment";

// @ts-expect-error `nuiTargetGame` is a property added by FiveM
export const nui: boolean = browser && window.nuiTargetGame === "gta5";
