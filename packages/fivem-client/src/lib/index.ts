import { sleep } from '@rpcore/fivem-shared';

export async function fadeValue(
	start: number,
	end: number,
	duration: number,
	steps: number,
	apply: (value: number) => number
) {
	const changePerIter = (start - end) / steps;
	const delay = duration / steps;

	for (let i = 0; i < steps; i++) {
		apply(start - changePerIter * i);
		await sleep(delay);
	}

	apply(end);
}
