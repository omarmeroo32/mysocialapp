// import { errorRes } from "../utils/errormassege.js";

import { NextFunction, Request, Response } from "express";
import { BadRequstExption } from "../utils/erorHandler";
import { ZodType } from "zod";
// import { Schema } from "mongoose";

type RequestKeys = "body" | "query" | "params" | "headers";
type SchemaType = Partial<Record<RequestKeys, ZodType>>;

export const validation = (schema: SchemaType) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const validationError = [];



        Object.entries(schema).forEach(([key, schema]) => {
            const validationRes = schema.safeParse(
                req[key as keyof Request],
            );
            if (!validationRes.success) {
                validationError.push({ [key]: validationRes.error.issues });
            }
        });

        if (validationError.length) {
            // errorRes({ msg: "the Error validation!", statusCode: 400, options: validationError });
            throw new BadRequstExption()
        }

        next();
    };
};