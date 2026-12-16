export interface IError extends Error {
    statusCode: number
}

export class AppError extends Error {
    constructor(msg: string, private statusCode: number, details?: unknown) {
        super(msg)
    }
}



export class NotFoundExption extends AppError {
    constructor(msg: string = "not found", details?: unknown) {
        super(msg, 404, details)
    }
}

export class BadRequstExption extends AppError {
    constructor(msg: string = "badrequsr", details?: unknown) {
        super(msg, 400, details)
    }
}

export class ExistExption extends AppError {
    constructor(msg: string = "exist!", details?: unknown) {
        super(msg, 400, details)
    }
}



export class UnathorizedException extends AppError {
    constructor(msg: string = "unathorized", details?: unknown) {
        super(msg, 401, details)
    }
}