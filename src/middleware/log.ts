import { getLoggerAlsContext, logger } from "@/util/log";
import Elysia from "elysia";
import { v4 } from "uuid";

export function logMiddleware() {
  return new Elysia()
    .onBeforeHandle(() => {
      const store = getLoggerAlsContext();
      store?.set("requestId", v4());
    })
    .onAfterHandle((c) => {
      const path = c.path;
      const method = c.request.method;
      const status = c.set.status;

      logger.info({
        status,
        path,
        method,
      });
    });
}
