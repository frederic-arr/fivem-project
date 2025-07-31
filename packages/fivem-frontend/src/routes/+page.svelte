<script lang="ts">
	import type { RuntimeRouter } from '@rpcore/fivem-runtime';
	import { nuiLink } from '@rpcore/fivem-shared/trpc/nui';
	import { createTRPCClient } from '@trpc/client';

	const runtimeClient = createTRPCClient<RuntimeRouter>({
		links: [
			nuiLink({
				// @ts-expect-error
				resource: GetParentResourceName(),
				namespace: 'com.rpcore.fivem.runtime'
			})
		]
	});

	runtimeClient.currentPlayerPosition.query().then((data) => {
		console.log('heading', data.heading);
	});
</script>

<h1 style="color: white">Welcome to SvelteKit</h1>
