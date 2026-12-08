import { log } from "@/util/log";
import Elysia from "elysia";
import { v4 } from "uuid";

export function logMiddleware() {
  return new Elysia()
    .onBeforeHandle(() => {
      const store = log.context;
      store?.set("requestId", v4());
    })
    .onAfterHandle((c) => {
      let params = {};
      if (c.query) {
        params = {
          ...c.query,
        };
      }
      if (c.body) {
        params = {
          ...c.body,
        };
      }

      const path = c.path;
      const method = c.request.method;
      const status = c.set.status;

      log.logger.info({
        status,
        path,
        method,
        params,
      });
    });
}
