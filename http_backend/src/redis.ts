import { createClient } from "redis";
import type { EngineResponse, Payload } from "./types";

interface PendingResponse {
    resolve: (response: EngineResponse) => void;
}

export class RedisManger {
    private BACKEND_ID: string; // For incoming Queues for each HTTP Backend
    private orderResolves: Map<string, PendingResponse> = new Map<string, PendingResponse>(); // For tacking each orderwith its resolve for the perticuler backend runing
    private publisher: ReturnType<typeof createClient>;
    private subscriber: ReturnType<typeof createClient>;

    constructor(BACKEND_ID: string) {
        this.BACKEND_ID = BACKEND_ID;
        this.publisher = createClient({ url: process.env.REDIS_URL as string }).on("error", (error) => {
            console.error("Redis publisher error", error);
        }) as any;

        this.subscriber = createClient({ url: process.env.REDIS_URL as string }).on("error", (error) => {
            console.error("Redis subscriber error", error);
        }) as any;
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

    trackOrder(packetIdentifire: string): Promise<EngineResponse> {
        return new Promise((resolve, reject) => {
            this.orderResolves.delete(packetIdentifire);

            const timeout = setTimeout(() => {
                this.orderResolves.delete(packetIdentifire);
                reject(new Error("Engine response timed out"));
            }, 10000); // 10 second timeout

            this.orderResolves.set(packetIdentifire, {
                resolve: (response) => {
                    clearTimeout(timeout);
                    resolve(response);
                }
            });
        });
    }
    async sendToEngine(queueData: string) {
        const packetIdentifire = crypto.randomUUID();
        const payload: Payload = JSON.parse(queueData)
        const message = {
            backendId: this.BACKEND_ID,
            packetIdentifire,
            payload
        }
        console.log("sending data to the engine", { message });
        const packetPromise = this.trackOrder(packetIdentifire);
        await this.publisher.lPush(process.env.PUBLISHER_QUEUE as string, JSON.stringify(message));
        console.log("data sent to the engine")
        return packetPromise;
    }
    async listenForEngineResponses() {
        console.log(`Listening for engine responses on ${this.BACKEND_ID + ":engine-response"}`);
        for (; ;) {
            const response = await this.subscriber.brPop(this.BACKEND_ID + ":engine-response", 5);
            if (!response) continue;
            try {
                const parsedResponse = JSON.parse(response.element) as EngineResponse;
                const pending = this.orderResolves.get(parsedResponse.packetIdentifire);
                if (!pending) continue;
                this.orderResolves.delete(parsedResponse.packetIdentifire);
                pending.resolve(parsedResponse);
            } catch (error) {
                console.error("Invalid engine response", error);
            }
        }
    }

}

export const redis = new RedisManger(crypto.randomUUID());

export async function sendToEngine(queueData: string) {
    return redis.sendToEngine(queueData);
}