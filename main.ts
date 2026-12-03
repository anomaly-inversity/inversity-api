import { config } from "@/core/config";
import { logger } from "@/core/log";
import { createRouter } from "@/core/route";
import openapi from "@elysiajs/openapi";

const app = createRouter()
  .use(openapi({ path: "/docs" }))
  .listen(config.app.port);

logger.info(`Application listening on ${app.server!.url}`);
