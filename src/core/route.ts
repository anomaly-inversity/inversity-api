import { authController } from "@/modules/auth/controller";
import { healthController } from "@/modules/health/controller";
import { profileController } from "@/modules/profile/controller";
import Elysia from "elysia";

export function createRouter() {
  const app = new Elysia();

  app.use(healthController()).use(authController()).use(profileController());

  return app;
}
