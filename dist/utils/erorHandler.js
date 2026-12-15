"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnathorizedException = exports.ExistExption = exports.BadRequstExption = exports.NotFoundExption = exports.AppError = void 0;
class AppError extends Error {
    statusCode;
    constructor(msg, statusCode) {
        super(msg);
        this.statusCode = statusCode;
    }
}
exports.AppError = AppError;
class NotFoundExption extends AppError {
    constructor(msg = "not found") {
        super(msg, 404);
    }
}
exports.NotFoundExption = NotFoundExption;
class BadRequstExption extends AppError {
    constructor(msg = "badrequsr") {
        super(msg, 400);
    }
}
exports.BadRequstExption = BadRequstExption;
class ExistExption extends AppError {
    constructor(msg = "exist!") {
        super(msg, 400);
    }
}
exports.ExistExption = ExistExption;
class UnathorizedException extends AppError {
    constructor(msg = "unathorized") {
        super(msg, 401);
    }
}
exports.UnathorizedException = UnathorizedException;
//# sourceMappingURL=erorHandler.js.map