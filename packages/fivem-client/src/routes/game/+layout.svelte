<script lang="ts">
	import Worker from './worker?worker';
	import { isNuiBaseEvent, type NuiEvent } from '@rpcore/fivem-shared/nui';

	let { children } = $props();
	const worker = new Worker();

	function forwardEventToWorker(data: NuiEvent) {
		worker.postMessage(data);
	}

	function handleMessage(ev: MessageEvent) {
		if (!isNuiBaseEvent(ev)) return;
		forwardEventToWorker(ev.data);
	}
</script>

<svelte:window onmessage={handleMessage} />

{@render children()}
