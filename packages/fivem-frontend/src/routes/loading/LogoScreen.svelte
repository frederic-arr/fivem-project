<script lang="ts">
	import { fade } from 'svelte/transition';
	import { GAME_NAME } from './settings';
	import { isNUIEvent } from './utils';
	import { onMount } from 'svelte';

	let lines = $state([] as string[]);
	let progress = $state(0);
	let showLoadingInfo = $state(false);

	function handleMessage(ev: MessageEvent) {
		if (!isNUIEvent(ev)) return;

		switch (ev.data.eventName) {
			case 'onDataFileEntry': {
				lines.push(`Chargement de ${ev.data.name}`);
				break;
			}
			case 'initFunctionInvoking': {
				lines.push(`Initialisation de ${ev.data.name}`);
				break;
			}
			case 'onLogLine': {
				lines.push(ev.data.message);
				break;
			}
			case 'loadProgress': {
				progress = ev.data.loadFraction;
				break;
			}
		}
	}

	$effect(() => {
		if (progress == 1) {
			setTimeout(() => {
				showLoadingInfo = false;
			}, 2000);
		}
	});
</script>

<div
	class="fullscreen pointer-events-none absolute top-0 flex select-none flex-col items-center justify-center space-y-6"
	{@attach () => {
		setTimeout(() => (showLoadingInfo = true && progress !== 1), 2000);
	}}
>
	<div class="flex flex-grow flex-col items-center justify-center space-y-6">
		<img src="/logo.svg" alt="Logo" class="w-xl h-xl object-contain" />
		<h1 class="logo text-5xl font-bold text-white">{GAME_NAME}</h1>
	</div>
</div>

{#if showLoadingInfo}
	<div
		class="align-center pointer-events-none absolute bottom-4 flex w-full select-none items-center justify-center gap-4"
		transition:fade
	>
		<div class="loader h-6 w-6"></div>
		<p class="text-sm tracking-widest text-neutral-400">
			Chargement du jeu ({Math.round(progress * 100)}%)
		</p>
	</div>

	<div class="pointer-events-none absolute bottom-14 w-full select-none" transition:fade>
		<div class="text-gray-300">
			<div class="text">
				{#each lines.slice(-10) as line, i (i)}
					<p>{line}</p>
				{/each}
			</div>
		</div>
	</div>
{/if}

<svelte:window onmessage={handleMessage} />

<style>
	.logo {
		font-family: 'logo-font';
	}

	.text {
		background: linear-gradient(to top, white, transparent);
		color: transparent;
		-webkit-background-clip: text;
		background-clip: text;
	}

	.loader {
		--color-from: white;
		--color-to: var(--color-neutral-400);
		aspect-ratio: 1.154;
		clip-path: polygon(50% 0, 100% 100%, 0 100%);

		display: grid;
		background:
			conic-gradient(from 0deg at 50% 60%, var(--color-from) 120deg, #0000 0),
			conic-gradient(from 120deg at 50% 60%, var(--color-from) 120deg, #0000 0),
			conic-gradient(from 240deg at 50% 60%, var(--color-from) 120deg, #0000 0),
			conic-gradient(from 0deg at 50% 60%, var(--color-to) 120deg, #0000 0),
			conic-gradient(from 120deg at 50% 60%, var(--color-to) 120deg, #0000 0),
			conic-gradient(from 240deg at 50% 60%, var(--color-to) 120deg, #0000 0), var(--color-from);
		background-size: 200% 200%;
		background-repeat: no-repeat;
		animation: l8 1.5s infinite;
	}

	@keyframes l8 {
		0% {
			background-position: left, top, right;
		}
		30%,
		50% {
			background-position: left, top, right, center, center, center;
		}
		80%,
		100% {
			background-position: center;
		}
	}
</style>
