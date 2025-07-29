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

	runtimeClient.currentPlayerPosition.query().then(console.log);
	runtimeClient.streamPlayerPosition.subscribe(void 0, {
	});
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
