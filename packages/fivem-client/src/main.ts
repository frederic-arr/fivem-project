import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@rpcore/fivem-server";
import type { RuntimeRouter } from "@rpcore/fivem-runtime";
import { nuiLink } from "@rpcore/fivem-trpc/nui/client";

const appTrpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: "https://172.19.69.162:3000",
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

const unsubscribe = runtimeTrpc.playerPosition.subscribe((() => {})(), {
  onData(value) {
    console.log("CLIENT SUBSCRIPTION", JSON.stringify(value));
  },
});

setTimeout(() => {
  unsubscribe.unsubscribe();
}, 2000);