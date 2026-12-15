"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Success = (res, data = {}, statusCode = 200, msg = "Success") => {
    return res.status(statusCode).json({
        status: statusCode,
        data: data,
        message: msg
    });
};
exports.default = Success;
//# sourceMappingURL=handler.Success.js.map