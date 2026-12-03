import { config } from "@/core/config";
import { Elysia } from "elysia";

const app = new Elysia()
  .get("/", () => ({ hello: "Bun👋" }))
  .listen(config.app.port);

console.log(`Application listening on ${app.server!.url}`);
