import { config } from "@/core/config";
import { AsyncLocalStorage } from "node:async_hooks";
import pino from "pino";

type LogContext = "requestId" | "userId";

export const log = {
  localStorage: new AsyncLocalStorage<Map<LogContext, any>>(),
  get context() {
    return this.localStorage.getStore();
  },
  get logger() {
    const ctx = this.context;

    return pino({
      level: config.log.level,
      base: null,
      redact: {
        paths: ["*.password", "*.token"],
        censor: "*redacted*",
      },
      mixin() {
        return ctx
          ? {
              requestId: ctx.get("requestId"),
              userId: ctx.get("userId"),
            }
          : {};
      },
    });
  },
};
