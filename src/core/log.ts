import pino from "pino";
import { config } from "./config";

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
});
