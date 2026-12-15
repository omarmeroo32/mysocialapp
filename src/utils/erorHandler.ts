export interface IError extends Error {
    statusCode: number
}

export class AppError extends Error {
    constructor(msg: string, private statusCode: number) {
        super(msg)
    }
}



export class NotFoundExption extends AppError {
    constructor(msg: string = "not found") {
        super(msg, 404)
    }
}

export class BadRequstExption extends AppError {
    constructor(msg: string = "badrequsr") {
        super(msg, 400)
    }
}

export class ExistExption extends AppError {
    constructor(msg: string = "exist!") {
        super(msg, 400)
    }
}



export class UnathorizedException extends AppError {
    constructor(msg: string = "unathorized") {
        super(msg, 401)
    }
}