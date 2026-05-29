export type Side = 
|"long" 
| "short"

export type Type = 
|"limit"
|"market"

export type Reset = {
    reset : true
}

export type CreateOrder = 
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

export type CreateUser = {
    enginCommand : EngineCommandType,
        userId: string,
        initialBalance: number
}


export type MarkPriceRequest = 
{       enginCommand : EngineCommandType,
        symbol: string,
        markPrice: 90.5,
        timestamp: number,
        runLiquidation: true      
}

export type Payload = CreateOrder| Reset |CreateUser | MarkPriceRequest


export type EngineResponse = {
    packetIdentifire: string,
    payload: any
  }
  

  export type EngineCommandType =
  | "create_order"
  | "create_user"
  | "get_user_balance"
  | "get_user_position"
  | "get_market"
  | "mark-price"
  | "funding"
  | "insurance_fund"
  | "adl_event"