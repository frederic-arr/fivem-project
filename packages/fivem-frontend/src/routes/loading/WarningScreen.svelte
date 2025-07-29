<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="min-h-screen grid grid-rows-[40vh_auto] gap-8">
	<div class="flex items-end justify-center">
		<h1 class="text-5xl text-red-500 text-center">Avertissement</h1>
	</div>
	<div class="flex items-start justify-center text-xl">
		<div class="max-w-[80ch] text-center">
			{@render children()}
		</div>
	</div>
</div>
