import { createRabbitMQ, MQExchange } from "@/core/queue";
import { log } from "./log";

export const rabbitMQ = {
  createChannel: createRabbitMQ,
  async publish(exchange: MQExchange, routingKey: string, content: any) {
    const channel = await this.createChannel();
    const res = channel.publish(exchange, routingKey, content);

    if (res) {
      log.logger.info({
        event: "queue",
        exchange,
        routingKey,
        content,
      });
    }
  },
};
