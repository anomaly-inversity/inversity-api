import { config } from "@/core/config";
import { logger, loggerAls } from "@/util/log";
import { createRouter } from "@/core/route";

loggerAls.run(new Map(), () => {
  createRouter().listen(config.app.port, (server) => {
    logger.info(`Application listening on ${server.url}`);
  });
});
