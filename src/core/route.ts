import { logMiddleware } from "@/middleware/log";
import { authController } from "@/modules/auth/controller";
import { healthController } from "@/modules/health/controller";
import { profileController } from "@/modules/profile/controller";
import { storageController } from "@/modules/storage/controller";
import openapi, { fromTypes } from "@elysiajs/openapi";
import Elysia from "elysia";

export function createRouter() {
  const app = new Elysia();

  app
    .use(
      logMiddleware()
        .use(healthController())
        .use(storageController())
        .use(authController())
        .use(profileController()),
    )

    .use(
      openapi({
        path: "/docs",
        references: fromTypes(),
        documentation: {
          components: {
            securitySchemes: {
              "Bearer Auth": {
                type: "http",
                scheme: "bearer",
                bearerFormat: "jwt",
              },
            },
          },
        },
      }),
    );

  return app;
}
