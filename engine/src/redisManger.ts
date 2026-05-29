
import { createClient } from "redis";


export class RedisManager {
    private publisher: ReturnType<typeof createClient>;
    private subscriber: ReturnType<typeof createClient>;

    constructor() {
        this.publisher = createClient({ url: process.env.REDIS_URL as string }).on("error", (error) => {
            console.error("Redis publisher error", error);
        }) as any;

        this.subscriber = createClient({ url: process.env.REDIS_URL as string }).on("error", (error) => {
            console.error("Redis subscriber error", error);
        }) as any ;
    }
    async connect(): Promise<void> {
        try {
            await Promise.all([this.publisher.connect(), this.subscriber.connect()]);
        } catch (error) {
            console.log(error)
        }
    }

    async ping(): Promise<void> {
        console.log("Publisher : ", await this.publisher.ping());
        console.log("Subscriber : ", await this.subscriber.ping());
        return
    }


    async sendDataToBackend(backendId: string, data: string) {
        await this.publisher.lPush(backendId + process.env.PUBLISHER_QUEUE as string, data);
    }

    async getDataFromBackend() {
        const response = await this.subscriber.brPop(process.env.SUBSCRIBER_QUEUE as string, 5);
        return response
    }
}

