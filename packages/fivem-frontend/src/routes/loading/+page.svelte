<script lang="ts">
	import { onMount } from 'svelte';
	import Warning from './warning.svelte';
	import { fade } from 'svelte/transition';
	import Logo from './logo.svelte';
	import { GAME_NAME, isNUIEvent } from './types';

	const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

	type Status = 'none' | 'epilepsy' | 'warning-pause' | 'fiction' | 'logo';
	let status: Status = $state('none');
  let loginForm: HTMLFormElement;

	let sequenceStartedAt = 0;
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

	onMount(async () => {
    console.log(window.nuiHandoverData);
    sessionStorage.setItem("authToken", window.nuiHandoverData.authToken);
		sequenceStartedAt = Date.now();
		for (const seq of sequence) {
			status = seq.status;
			await sleep(seq.duration);
		}
	});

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

<audio
	src="/intro.mp3"
	{@attach (audio) => {
		(async () => {
      audio.volume=0;
			await audio.play();
			audio.pause();

			const dropAt = 19.7;
			const introDuration = sequence.reduce((acc, s) => acc + s.duration, LOGO_FADE / 4) / 1000;
			const delta = (Date.now() - sequenceStartedAt) / 1000;
			audio.currentTime = dropAt - delta - introDuration;
			audio.play();
		})();
	}}
></audio>

<div class="h-screen p-6">
	{#if status === 'epilepsy' || status === 'warning-pause' || status === 'fiction'}
		<div transition:fade={{ duration: FADE }}>
			<Warning>
				{#if status === 'epilepsy'}
					<span out:fade={{ duration: FADE }}>
						{GAME_NAME} contient des sequences de lumières clignotantes qui pourraient affecter les personnes
						sujettes à des crises d'épilepsie photosensible ou à d'autres troubles liées à la photosensibilité.
					</span>
				{:else if status === 'fiction'}
					<span transition:fade={{ duration: FADE }}>
						{GAME_NAME} est une oeuvre de fiction. Les événements, personnages et propos tenus par les
						joueurs ne représentent pas la réalité.
					</span>
				{/if}
			</Warning>
		</div>
	{:else if status === 'logo'}
		<div class="h-full" transition:fade={{ delay: LOGO_DELAY, duration: LOGO_FADE }}>
			<Logo />
		</div>
	{/if}
</div>

<svelte:window onmessage={handleMessage} />
<form method="POST" bind:this={loginForm}>
	<input type="hidden" name="token" value="MYTOKEN" />
</form>

<style>
	:global(html, body) {
		padding: 0;
		margin: 0;
		overflow: hidden;
		background-color: black;
		color: var(--color-white);
	}
</style>
