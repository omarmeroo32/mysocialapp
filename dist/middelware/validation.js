"use strict";
// import { errorRes } from "../utils/errormassege.js";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const erorHandler_1 = require("../utils/erorHandler");
const validation = (schema) => {
    return (req, res, next) => {
        const validationError = [];
        Object.entries(schema).forEach(([key, schema]) => {
            const validationRes = schema.safeParse(req[key]);
            if (!validationRes.success) {
                validationError.push({ [key]: validationRes.error.issues });
            }
        });
        if (validationError.length) {
            // errorRes({ msg: "the Error validation!", statusCode: 400, options: validationError });
            throw new erorHandler_1.BadRequstExption();
        }
        next();
    };
};
exports.validation = validation;
//# sourceMappingURL=validation.js.map