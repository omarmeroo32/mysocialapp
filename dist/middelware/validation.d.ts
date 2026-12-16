import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
type RequestKey = "body" | "params" | "query";
export type ValidationSchema = Partial<Record<RequestKey, ZodType>>;
export declare const validation: (schema: ValidationSchema) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validation.d.ts.map