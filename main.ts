import { config } from "@/core/config";
import { log } from "@/util/log";
import { createRouter } from "@/core/route";

log.localStorage.run(new Map(), () => {
  createRouter().listen(config.app.port, (server) => {
    log.logger.info(`Application listening on ${server.url}`);
  });
});
