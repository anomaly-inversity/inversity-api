import { createAuthRoute } from "@/modules/auth/route";
import { createHealthRoute } from "@/modules/health/route";
import Elysia from "elysia";

const routes = [createHealthRoute(), createAuthRoute()];

export function createRouter() {
  const app = new Elysia();

  app.use(routes);

  return app;
}
