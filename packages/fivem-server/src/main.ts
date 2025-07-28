import { createHTTPServer } from "@trpc/server/adapters/standalone";
import { publicProcedure, router } from "./trpc";

type User = {
  name: string;
};

const appRouter = router({
  userList: publicProcedure.query(async () => {
    const users: User[] = [{ name: "Bob" }];
    return users;
  }),
});

const server = createHTTPServer({
  router: appRouter,
});

server.listen(3000);

export type AppRouter = typeof appRouter;
