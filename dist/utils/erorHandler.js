"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnathorizedException = exports.ExistExption = exports.BadRequstExption = exports.NotFoundExption = exports.AppError = void 0;
class AppError extends Error {
    statusCode;
    constructor(msg, statusCode, details) {
        super(msg);
        this.statusCode = statusCode;
    }
}
exports.AppError = AppError;
class NotFoundExption extends AppError {
    constructor(msg = "not found", details) {
        super(msg, 404, details);
    }
}
exports.NotFoundExption = NotFoundExption;
class BadRequstExption extends AppError {
    constructor(msg = "badrequsr", details) {
        super(msg, 400, details);
    }
}
exports.BadRequstExption = BadRequstExption;
class ExistExption extends AppError {
    constructor(msg = "exist!", details) {
        super(msg, 400, details);
    }
}
exports.ExistExption = ExistExption;
class UnathorizedException extends AppError {
    constructor(msg = "unathorized", details) {
        super(msg, 401, details);
    }
}
exports.UnathorizedException = UnathorizedException;
//# sourceMappingURL=erorHandler.js.map