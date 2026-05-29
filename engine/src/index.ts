import { RedisManager } from "./redisManger";
import { EngineConsumer } from "./EngineConsumer";

async function bootstrap() {
    const redis = new RedisManager();

    await redis.connect();
    await redis.ping();

    console.log("Engine started");

    const consumer = new EngineConsumer(
        redis
    );

    consumer.start();
}

bootstrap();