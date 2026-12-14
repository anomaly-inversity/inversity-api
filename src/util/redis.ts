import { createRedisClient } from "@/core/redis";

export const redisPublisher = createRedisClient();
export const redisSubscriber = redisPublisher.duplicate();
