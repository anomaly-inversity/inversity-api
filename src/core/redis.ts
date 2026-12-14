import { createClient } from "redis";
import { config } from "./config";

export function createRedisClient() {
  const client = createClient({
    url: config.redis.url,
  });

  return client;
}
