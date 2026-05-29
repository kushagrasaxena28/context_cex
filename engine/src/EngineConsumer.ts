import { processOrder } from "./engine";
import { RedisManager } from "./redisManger";

export class EngineConsumer {
    private redis: RedisManager;

    constructor(redis: RedisManager) {
        this.redis = redis;
    }
    async start() {
        while (true) {
            const response = await this.redis.getDataFromBackend();
            if (!response) continue;

            const incomingData = JSON.parse(response.element);
            const payload = incomingData.payload;

            const result = await processOrder(payload);

            await this.redis.sendDataToBackend(incomingData.backendId, JSON.stringify({
                packetIdentifire: incomingData.packetIdentifire,
                response: result
            }));
        }
    }
}