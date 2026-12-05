import { config } from "@/core/config";
import { logger } from "@/core/log";
import { createRouter } from "@/core/route";
import openapi, { fromTypes } from "@elysiajs/openapi";

const app = createRouter()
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
  )
  .listen(config.app.port);

logger.info(`Application listening on ${app.server!.url}`);
