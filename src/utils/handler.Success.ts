import type { Response } from "express"

const Success = (res: Response, data: Object = {}, statusCode: number = 200, msg: string = "Success") => {
    return res.status(statusCode).json({
        status: statusCode,
        data: data,
        message: msg
    })
}

export default Success

