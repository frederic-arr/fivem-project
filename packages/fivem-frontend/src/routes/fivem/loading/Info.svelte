<script lang="ts">
	import { fade } from 'svelte/transition';

	interface Props {
		lines: string[];
		progress: number;
		waiting: boolean;
	}

  const maxLinesShown = 10;
	let { lines, progress, waiting }: Props = $props();
</script>

<div
	class="align-center pointer-events-none absolute bottom-4 flex w-screen select-none items-center justify-center gap-4"
	transition:fade
>
	<div class="loader h-6 w-6"></div>
	<p class="text-sm tracking-widest text-neutral-400">
		{#if waiting}
			En attente du serveur...
		{:else}
			Chargement du jeu... ({Math.round(progress * 100)}%)
		{/if}
	</p>
</div>

{#if !waiting}
	<div class="pointer-events-none absolute bottom-14 left-8 w-screen select-none" transition:fade>
		<div class="text-gray-300">
			<div class="text">
				{#each lines.slice(-maxLinesShown) as line, i (i)}
					<p>{line}</p>
				{/each}
			</div>
		</div>
	</div>
{/if}

<style>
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
		animation: l8 calc((60s / var(--bpm)) * 2) infinite;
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
