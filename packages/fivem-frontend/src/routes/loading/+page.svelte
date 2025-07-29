<script lang="ts">
	import Warning from './WarningScreen.svelte';
	import { fade } from 'svelte/transition';
	import Logo from './LogoScreen.svelte';
	import { isNUIEvent } from './utils';
	import SynchronizedAudioDrop from './SynchronizedAudioDrop.svelte';
	import { browser } from '$app/environment';
	import { run, sleep } from '$lib/utils';
	import { EPILEPSY_WARNING, FICTION_WARNING } from './settings';

	type Status = 'none' | 'epilepsy' | 'warning-pause' | 'fiction' | 'logo';
	let status: Status = $state('none');
	let showLoadingScreen = $state(true);

	const FADE = 600;
	const LOGO_DELAY = 1000;
	const LOGO_FADE = 1000;
	const sequence: { status: Status; duration: number }[] = [
		{ status: 'none', duration: 500 },
		{ status: 'epilepsy', duration: 5000 },
		{ status: 'warning-pause', duration: 1000 },
		{ status: 'fiction', duration: 5000 },
		{ status: 'logo', duration: LOGO_DELAY }
	];

	function handleMessage(ev: MessageEvent) {
		if (!isNUIEvent(ev)) return;
	}
</script>

<svelte:head>
	<style>
		@font-face {
			font-family: 'logo-font';
			font-style: normal;
			font-weight: normal;
			src: url('/logo-font.woff2') format('woff2');
		}
	</style>
</svelte:head>

<div class="fullscreen">
	{#if browser}
		<SynchronizedAudioDrop
			path={'/intro.mp3'}
			dropAt={19.7}
			introDuration={sequence.reduce((acc, s) => acc + s.duration, LOGO_FADE / 4) / 1000}
			sequenceStartedAt={Date.now()}
		/>
	{/if}

	{#if showLoadingScreen}
		<div class="fullscreen background" out:fade={{ delay: 500, duration: 500 }}></div>

		<div
			class="fullscreen p-6"
			out:fade
			{@attach () => {
				run(async () => {
					for (const seq of sequence) {
						status = seq.status;
						await sleep(seq.duration);
					}
				});
			}}
		>
			{#if status === 'epilepsy' || status === 'warning-pause' || status === 'fiction'}
				<div class="cursor-none select-none" transition:fade={{ duration: FADE }}>
					<Warning>
						{#if status === 'epilepsy'}
							<span out:fade={{ duration: FADE }}>{EPILEPSY_WARNING}</span>
						{:else if status === 'fiction'}
							<span transition:fade={{ duration: FADE }}>{FICTION_WARNING}</span>
						{/if}
					</Warning>
				</div>
			{:else if status === 'logo'}
				<div class="fullscreen" transition:fade={{ delay: LOGO_DELAY, duration: LOGO_FADE }}>
					<Logo />
				</div>
			{/if}
		</div>
	{/if}
</div>

<svelte:window onmessage={handleMessage} />

<style>
	.background {
		background-color: black;
		z-index: -999999999;
	}
</style>
