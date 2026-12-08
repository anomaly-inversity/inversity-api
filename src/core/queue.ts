import { connect } from "amqplib";
import { config } from "./config";

export type MQExchange = "document.topic";

export async function createRabbitMQ() {
  const connection = await connect(config.queue.endpoint);
  const channel = await connection.createChannel();

  const exchanges: MQExchange[] = ["document.topic"];

  await Promise.all(
    exchanges.map(async (exchange) => {
      await channel.assertExchange(exchange, "topic", { durable: true });
    }),
  );

  return channel;
}
