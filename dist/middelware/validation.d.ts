import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
type RequestKeys = "body" | "query" | "params" | "headers";
type SchemaType = Partial<Record<RequestKeys, ZodType>>;
export declare const validation: (schema: SchemaType) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validation.d.ts.map