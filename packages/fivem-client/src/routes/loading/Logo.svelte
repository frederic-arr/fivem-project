<script lang="ts">
	import { GAME_NAME } from '@rpcore/fivem-shared/settings';
</script>

<div
	class="fullscreen pointer-events-none absolute top-0 flex select-none flex-col items-center justify-center space-y-6"
>
	<div class="flex flex-grow flex-col items-center justify-center space-y-6">
		<img src={'/logo.svg'} alt="Logo" class="w-xl h-xl object-contain" />
		<h1 class="logo text-5xl font-bold text-white">{GAME_NAME}</h1>
	</div>
</div>

<style>
	.logo {
		font-family: 'logo-font';
	}
</style>
