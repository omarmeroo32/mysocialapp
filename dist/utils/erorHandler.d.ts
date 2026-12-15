export interface IError extends Error {
    statusCode: number;
}
export declare class AppError extends Error {
    private statusCode;
    constructor(msg: string, statusCode: number);
}
export declare class NotFoundExption extends AppError {
    constructor(msg?: string);
}
export declare class BadRequstExption extends AppError {
    constructor(msg?: string);
}
export declare class ExistExption extends AppError {
    constructor(msg?: string);
}
export declare class UnathorizedException extends AppError {
    constructor(msg?: string);
}
//# sourceMappingURL=erorHandler.d.ts.map