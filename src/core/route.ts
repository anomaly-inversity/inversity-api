import { logMiddleware } from "@/middleware/log";
import { authController } from "@/modules/auth/controller";
import { healthController } from "@/modules/health/controller";
import { profileController } from "@/modules/profile/controller";
import { storageController } from "@/modules/storage/controller";
import { openapi, fromTypes } from "@elysiajs/openapi";
import { cors } from "@elysiajs/cors";
import Elysia from "elysia";
import { config } from "./config";
import { documentController } from "@/modules/document/controller";
import { errorMiddleware } from "@/middleware/error";
import { auth } from "@/util/auth";

export function createRouter() {
  const app = new Elysia()
    .use(
      cors({
        credentials: true,
      }),
    )
    .mount(auth.handler)
    .use(
      logMiddleware().use(
        errorMiddleware()
          .use(healthController())
          .use(storageController())
          .use(authController())
          .use(profileController())
          .use(documentController()),
      ),
    )
    .use(
      openapi({
        path: "/docs",
        references: fromTypes(),
        documentation: {
          info: {
            title: config.app.name,
            version: "1.0.0",
          },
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
