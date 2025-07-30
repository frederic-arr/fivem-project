<script lang="ts">
	import type { RuntimeRouter } from '@rpcore/fivem-runtime';
	import { createNUILink } from '@rpcore/fivem-shared/trpc/nui';
	import { createTRPCClient } from '@trpc/client';

	const runtimeClient = createTRPCClient<RuntimeRouter>({
		links: [
			createNUILink({
				// @ts-expect-error
				resource: GetParentResourceName(),
				namespace: 'com.rpcore.fivem.runtime',
				transformer: {
					input: {
						deserialize: (obj) => obj,
						serialize: (obj) => obj
					},
					output: {
						deserialize: (obj) => obj,
						serialize: (obj) => obj
					}
				}
			})
		]
	});

	// runtimeClient.currentPlayerPosition.query().then(console.log);
	// runtimeClient.streamPlayerPosition.subscribe(void 1, {
	// });
	// runtimeClient.streamPlayerPosition.subscribe(void 1, {
	// });

	const unsub = runtimeClient.streamPlayerPosition.subscribe(void 1, {
		onComplete() {
			console.log('nui.streamPlayerPosition.complete');
		},
		onError(err) {
			console.log('nui.streamPlayerPosition.error', err);
		},
    onStarted(opts) {
      console.log('nui.streamPlayerPosition.started', opts);
    },
    onStopped() {
      console.log('nui.streamPlayerPosition.stopped');
    },
    onData(value) {
      console.log('nui.streamPlayerPosition.data', value.heading);
    },
	});
  setTimeout(() => {
    unsub.unsubscribe();
  }, 5000);
	// runtimeClient.streamPlayerPosition.subscribe(void 1, {
	//   // onData(value) {

	//   // },
	// });
	// runtimeClient.streamPlayerPosition.subscribe(void 1, {
	// });
</script>

<!-- <script lang="ts">
	import { onMount } from "svelte";

  onMount(() => {
    console.log({ authToken: sessionStorage.getItem("authToken") });
  })
</script>

<div class="pointer-events-none select-none">
  <p>Visit2222 <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
  </div> -->
<h1 style="color: white">Welcome to SvelteKit</h1>
