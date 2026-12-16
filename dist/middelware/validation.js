"use strict";
// import { errorRes } from "../utils/errormassege.js";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const erorHandler_1 = require("../utils/erorHandler");
const validation = (schema) => {
    return (req, res, next) => {
        const errors = [];
        for (const key of Object.keys(schema)) {
            const result = schema[key].safeParse(req[key] ?? {});
            if (!result.success) {
                for (const issue of result.error.issues) {
                    errors.push({ key, path: issue.path, message: issue.message });
                }
                continue;
            }
            // req.query is a read-only getter in express 5
            if (key == "body") {
                req.body = result.data;
            }
        }
        if (errors.length) {
            throw new erorHandler_1.BadRequstExption("validation error", errors);
        }
        next();
    };
};
exports.validation = validation;
//# sourceMappingURL=validation.js.map