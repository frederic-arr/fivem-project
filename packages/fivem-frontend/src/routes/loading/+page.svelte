<script lang="ts">
	import Warning from './WarningScreen.svelte';
	import { fade } from 'svelte/transition';
	import Logo from './Logo.svelte';
	import { EPILEPSY_WARNING, FICTION_WARNING } from './settings';
	import Info from './Info.svelte';

	const FADE = 600;
	const BPM = 95;
	const SONG = '/intro.mp3';

	const initialDelay = 0.5;
	const warningDuration = 5;
	const warningPause = 1;

	const infoStart = 22;
	const logoStart = 19.5;

	const lastWarnEnd = logoStart - warningPause;
	const lastWarnStart = lastWarnEnd - warningDuration;
	const firstWarnEnd = lastWarnStart - warningPause;
	const firstWarnStart = firstWarnEnd - warningDuration;

	let currentTime = $state(firstWarnStart - initialDelay);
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

<audio src={SONG} loop autoplay bind:currentTime></audio>

<div class="fullscreen">
	<div class="fullscreen background" out:fade={{ delay: 500, duration: 500 }}></div>

	{currentTime}

	{#if currentTime > firstWarnStart && currentTime < lastWarnEnd}
		<div class="cursor-none select-none" transition:fade={{ duration: FADE }}>
			<Warning>
				{#if currentTime > firstWarnStart && currentTime < firstWarnEnd}
					<span out:fade={{ duration: FADE }}>{EPILEPSY_WARNING}</span>
				{:else if currentTime > lastWarnStart && currentTime < lastWarnEnd}
					<span transition:fade={{ duration: FADE }}>{FICTION_WARNING}</span>
				{/if}
			</Warning>
		</div>
	{/if}

	{#if currentTime > logoStart}
		<div class="cursor-none select-none" transition:fade={{ duration: FADE }}>
			<Logo />
		</div>
	{/if}

	{#if currentTime > infoStart}
		<div class="cursor-none select-none" transition:fade={{ duration: FADE }}>
			<Info --bpm={BPM} />
		</div>
	{/if}
</div>

<style>
	.background {
		background-color: black;
		z-index: -999999999;
	}
</style>
