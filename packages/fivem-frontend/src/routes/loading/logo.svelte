<script lang="ts">
	import { GAME_NAME, isNUIEvent } from './types';

  let lines = $state([] as string[]);
  let progress = $state(0);

  function handleMessage(ev: MessageEvent) {
    if (!isNUIEvent(ev)) return;

    switch (ev.data.eventName) {
      case "onDataFileEntry": {
        lines.push(`Chargement de ${ev.data.name}`);
        break;
      }
      case "initFunctionInvoking": {
        lines.push(`Initialisation de ${ev.data.name}`);
        break;
      }
      case "onLogLine": {
        lines.push(ev.data.message);
        break;
      }
      case "loadProgress": {
        progress = ev.data.loadFraction;
        break;
      }
    }
  }
</script>

<div class="absolute top-0 flex h-full w-full flex-col items-center justify-center space-y-6">
	<div class="flex flex-grow flex-col items-center justify-center space-y-6">
		<img src="/logo.svg" alt="Logo" class="w-xl h-xl object-contain" />
		<h1 class="logo text-5xl font-bold text-white">{GAME_NAME}</h1>
	</div>
</div>

<div class="absolute bottom-14 w-full">
	<div class="text-gray-300">
		<div class="text">
      {#each lines.slice(-10) as line, i (i)}
			  <p>{line}</p>
      {/each}
    </div>
	</div>
</div>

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
</style>


<svelte:window onmessage={handleMessage} />
