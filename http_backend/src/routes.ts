import { Router } from "express";
import { CreateOrderSchema, sendValidationError } from "./validation";
import type { CreateOrder, EngineCommandType } from "./types";
import { sendToEngine } from "./redis";

export const appRouter = Router();



appRouter.post('/orders', async (req,res)  => {

    const parsedBody = CreateOrderSchema.safeParse(req.body)

    if (!parsedBody.success) {
        sendValidationError(res, parsedBody.error);
        return;
    }
    const { userId ,symbol ,side ,type ,quantity ,leverage ,postOnly } = parsedBody.data ;
    let clientOrderId ;
    if (parsedBody.data.clientOrderId){
        clientOrderId = parsedBody.data.clientOrderId
    }
    else {
        clientOrderId = ""

    }
    let price ;
    if(!parsedBody.data.price){
        price = 1
    }
    price = parsedBody.data.price;
    const enginCommand : EngineCommandType = "create_order";
    const orderId = crypto.randomUUID();
    const response = await sendToEngine(JSON.stringify({enginCommand ,orderId, userId ,symbol ,side ,type ,price ,quantity ,leverage ,postOnly ,clientOrderId}));
    res.status(200).json(response.payload);


})