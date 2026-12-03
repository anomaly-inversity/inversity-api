import { config } from "@/core/config";
import { logger } from "@/core/log";
import { Elysia } from "elysia";

const app = new Elysia()
  .get("/", () => ({ hello: "Bun👋" }))
  .listen(config.app.port);

logger.info(`Application listening on ${app.server!.url}`);
