import type { Response } from "express";
import type { ZodError } from "zod";
import { z } from "zod";



export const SideSchema = z.enum(["long", "short"]);
export const TypeSchema = z.enum(["limit", "market"]);

export const CreateOrderSchema = z.object({
    userId: z.string().min(1),
    symbol: z.string().min(1),
    side: SideSchema,
    type: TypeSchema,
    price: z.number().nonnegative().optional(),
    quantity: z.number().nonnegative(),
    leverage: z.number().nonnegative(),
    postOnly: z.literal(false),
    clientOrderId: z.string().optional()
});

export const CreatOrderSchema = CreateOrderSchema;

export const CreateUserSchema = z.object({
    userId: z.string().min(1),
    initialBalance: z.number().nonnegative()
});

export const MarkPriceRequestSchema = z.object({
    symbol: z.string().min(1),
    markPrice: z.literal(90.5),
    timestamp: z.number(),
    runLiquidation: z.literal(true)
});

export function sendValidationError(res: Response, error: ZodError): void {
  res.status(400).json({
    error: "validation_error",
    issues: error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    })),
  });
}