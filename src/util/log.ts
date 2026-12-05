import { config } from "@/core/config";
import { AsyncLocalStorage } from "node:async_hooks";
import pino from "pino";

type LogContext = "requestId" | "userId";

export const loggerAls = new AsyncLocalStorage<Map<LogContext, any>>();

export const getLoggerAlsContext = () => {
  return loggerAls.getStore();
};

export const logger = pino({
  level: config.log.level,
  base: null,
  transport:
    config.isDevelopment() && false
      ? {
          target: "pino-pretty",
          options: {
            ignore: "hostname,pid",
          },
        }
      : undefined,
  mixin() {
    const store = getLoggerAlsContext();
    return store
      ? {
          requestId: store.get("requestId"),
          userId: store.get("userId"),
        }
      : {};
  },
});
