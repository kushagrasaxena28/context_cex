export interface UserBalance {
    availableBalance: number;
    blockedBalance: number;
}

export interface Fill {
    price: number;
    quantity: number;
    makerOrderId: string;
    makerUserId: string;
    takerUserId: string;
}

export interface Order {
    orderId: string;
    userId: string;
    symbol: string;
    side: "buy" | "sell";
    type: "market" | "limit";
    price: number;
    quantity: number;
    remainingQuantity: number;
    leverage?: number;
    postOnly?: boolean;
    clientOrderId?: string;
}

export interface OrderBook {
    bids: Order[]; // descending order by price
    asks: Order[]; // ascending order by price
}

export interface MatchingResult {
    ordersmatched: Map<string , Order>;
    fills: Fill[];
}

export const usersBalance = new Map<string, UserBalance>();
export const orderBooks = new Map<"BTC-PERP", OrderBook>();
export const orders = new Map<string, Order>();

export async function processOrder(payload: any) {

    if (payload.enginCommand === "create_order"){
        if(payload.side === "long"){
            
        }else {

        }

    }

    /*

    {   enginCommand : EngineCommandType,
        userId: string,
        symbol: string,
        side: Side,
        type: Type,
        price: number,
        quantity: number,
        leverage: number,
        postOnly: false,
        clientOrderId?: string
      }
    {
  "orderId": "order-1",
  "status": "filled",
  "reason": "optional reason",
  "fills": [
    {
      "price": 105,
      "quantity": 5,
      "makerOrderId": "order-0",
      "makerUserId": "maker",
      "takerUserId": "alice"
    }
  ],
  "remainingQuantity": 0,
  "cancelledQuantity": 0,
  "margin": {
    "locked": 525,
    "used": 525,
    "released": 0
  }
}
    */
    
}