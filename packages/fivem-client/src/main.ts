import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@rpcore/fivem-server";
import type { RuntimeRouter } from "@rpcore/fivem-runtime";
import { nuiLink } from "@rpcore/fivem-trpc/nui/client";

const appTrpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: "http://127.0.0.1:3000",
    }),
  ],
});

const runtimeTrpc = createTRPCClient<RuntimeRouter>({
  links: [
    nuiLink({
      resource: GetParentResourceName(),
      event: "fivem-runtime.rpcore.com+trpc",
    }),
  ],
});

const unsubscribe = runtimeTrpc.playerPosition.subscribe(
  {},
  {
    onData(value) {
      // @ts-expect-error
      postionText.innerHTML = `x: ${Math.round(value.x * 100) / 100}, y: ${Math.round(value.y * 100) / 100}`;
    },
  }
);

// setTimeout(() => {
//   unsubscribe.unsubscribe();
// }, 2000);
