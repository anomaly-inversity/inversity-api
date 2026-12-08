import { log } from "@/util/log";
import Elysia from "elysia";
import { v4 } from "uuid";

function getEndpointInfo(c: any) {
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

  return { path, method, status, params };
}

export function logMiddleware() {
  return new Elysia()
    .onBeforeHandle(() => {
      const store = log.context;
      store?.set("requestId", v4());
    })
    .onAfterHandle((c) => {
      const { status, path, method, params } = getEndpointInfo(c);

      log.logger.info({
        status,
        path,
        method,
        params,
      });
    })
    .onError((c) => {
      const { status, path, method, params } = getEndpointInfo(c);
      if (c.error instanceof Error) {
        log.logger.error({
          status,
          path,
          method,
          params,
          error: c.error?.message,
        });
      }
    });
}
