<script lang="ts">
	import {
		LOADINGSCREEN_FADEOUT_DURATION,
		GAME_NAME,
		LOADINGSCREEN_RUNTIME_INIT_EVENT,
		LOADINGSCREEN_RUNTIME_READY_EVENT
	} from '@rpcore/fivem-shared/settings';
	import { run, sleep } from '@rpcore/fivem-shared';
	import Warning from './WarningScreen.svelte';
	import { fade } from 'svelte/transition';
	import Logo from './Logo.svelte';
	import Info from './Info.svelte';
	import { isNuiLoadscreenEvent } from '@rpcore/fivem-shared/loadscreen';

	/** Settings related to the song */
	const BPM = 95;
	const SONG = '/intro.mp3';
	const infoStart = 22;
	const logoStart = 19.5;

	const fadeDuration = 600;
	const initialDelay = 0.5;
	const warningDuration = 5;
	const warningPause = 1;

	const LOADINGSCREEN_EPILEPSY = `${GAME_NAME} contient des sequences de lumières clignotantes qui pourraient affecter les personnes sujettes à des crises d'épilepsie photosensible ou à d'autres troubles liées à la photosensibilité.`;
	const LOADINGSCREEN_FICTION = `${GAME_NAME} est une oeuvre de fiction. Les événements, personnages et propos tenus par les joueurs ne représentent pas la réalité.`;

	const lastWarnEnd = logoStart - warningPause;
	const lastWarnStart = lastWarnEnd - warningDuration;
	const firstWarnEnd = lastWarnStart - warningPause;
	const firstWarnStart = firstWarnEnd - warningDuration;

	let currentTime = $state(firstWarnStart - initialDelay);
	let volume = $state(1);
	let showLoadingScreen = $state(true);
	let loadingProgress = $state(0);
	let loadingLines = $state([] as string[]);
	let waitingForInit = $state(false);

	let introSequenceShown = $state(false);

	$effect(() => {
		introSequenceShown = introSequenceShown || currentTime > infoStart;
	});

	function shutdown() {
		const startVolume = volume;
		showLoadingScreen = false;
		run(async () => {
			const fadeDuration = LOADINGSCREEN_FADEOUT_DURATION;
			const fadeIterations = 100;
			const fadeChangePerIter = startVolume / fadeIterations;
			for (let i = 0; i < fadeIterations; i += 1) {
				volume = startVolume - fadeChangePerIter * i;
				await sleep(fadeDuration / fadeIterations);
			}
		});
	}

	function handleMessage(ev: MessageEvent) {
		if (!isNuiLoadscreenEvent(ev)) return;
		switch (ev.data.eventName) {
			case 'onDataFileEntry': {
				loadingLines.push(`Chargement de ${ev.data.name}`);
				break;
			}
			case 'initFunctionInvoking': {
				loadingLines.push(`Initialisation de ${ev.data.name}`);
				break;
			}
			case 'onLogLine': {
				loadingLines.push(ev.data.message);
				break;
			}
			case 'loadProgress': {
				loadingProgress = ev.data.loadFraction;
				break;
			}
			case LOADINGSCREEN_RUNTIME_INIT_EVENT: {
				waitingForInit = true;
				break;
			}
			case LOADINGSCREEN_RUNTIME_READY_EVENT: {
				shutdown();
				break;
			}
		}
	}
</script>

<svelte:head>
	<link rel="preload" href="/intro.mp3" as="audio" crossorigin="anonymous" />
	<link rel="preload" href="/logo.svg" as="image" crossorigin="anonymous" />
	<link rel="preload" href="/logo-font.woff2" as="font" crossorigin="anonymous" />

	<style>
		@font-face {
			font-family: 'logo-font';
			font-style: normal;
			font-weight: normal;
			src: url('/logo-font.woff2') format('woff2');
		}
	</style>
</svelte:head>

<svelte:window onmessage={handleMessage} />

<audio src={SONG} loop autoplay bind:currentTime bind:volume></audio>

{#if showLoadingScreen}
	<div
		class={['fullscreen', { 'cursor-none select-none': currentTime < logoStart }]}
		out:fade={{ duration: 1000 }}
	>
		<div class="fullscreen background" out:fade={{ delay: 500, duration: 500 }}></div>

		{#if !introSequenceShown && currentTime >= firstWarnStart && currentTime <= lastWarnEnd}
			<div transition:fade={{ duration: fadeDuration }}>
				<Warning>
					{#if currentTime > firstWarnStart && currentTime < firstWarnEnd}
						<span out:fade={{ duration: fadeDuration }}>{LOADINGSCREEN_EPILEPSY}</span>
					{:else if currentTime > lastWarnStart && currentTime < lastWarnEnd}
						<span transition:fade={{ duration: fadeDuration }}>{LOADINGSCREEN_FICTION}</span>
					{/if}
				</Warning>
			</div>
		{/if}

		{#if showLoadingScreen && (introSequenceShown || currentTime >= logoStart)}
			<div class="select-none" transition:fade={{ duration: fadeDuration }}>
				<Logo />
			</div>
		{/if}

		{#if showLoadingScreen && (introSequenceShown || currentTime >= infoStart)}
			<div class="select-none" transition:fade={{ duration: fadeDuration }}>
				<Info
					--bpm={BPM}
					lines={loadingLines}
					progress={loadingProgress}
					waiting={waitingForInit}
				/>
			</div>
		{/if}
	</div>
{/if}

<style>
	.background {
		background-color: black;
		z-index: -999999999;
	}
</style>
