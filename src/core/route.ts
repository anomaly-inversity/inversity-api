import { authController } from "@/modules/auth/controller";
import { healthController } from "@/modules/health/controller";
import Elysia from "elysia";

export function createRouter() {
  const app = new Elysia();

  app.use(healthController()).use(authController());

  return app;
}
