import { browser } from '$app/environment';

export function isNui(): boolean {
	if (!browser) return false;

  // @ts-expect-error We are checking if the proerty exist
	return window.nuiTargetGame === 'gta5';
}
