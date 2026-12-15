import { number } from "zod";
import { BadRequstExption, NotFoundExption, UnathorizedException } from "../utils/erorHandler";
import jwt from "jsonwebtoken";
import { ACCESS, REFRESH } from "../config";
import { Types } from "mongoose";
import { userModel } from "../Db/model/user";
import { Huser } from "../model/usermodel/user.types";
import type { NextFunction, Request, Response } from "express";
import { clients } from "../Db/Redis.connect";
import { SessionidKey } from "../utils/redis.server";
// import { NextFunction, Request, Response } from "express"



enum EnumToken {
    access,
    refresh
}



declare module "express-serve-static-core" {
    interface Request {
        user?: Huser,
        jti?: string
    }
}

export const auth = async (req: Request, res: Response, next: NextFunction) => {
    const { authorization } = req.headers
    const { user, jti } = await deecoding({ authorization })
    req.user = user
    req.jti = jti

    next()
}






const deecoding = async ({ authorization, Tokentype = EnumToken.access }: { authorization: undefined | string, Tokentype?: string | number }) => {
    if (!authorization) {
        throw new BadRequstExption("auth undfaine")
    }

    const token = authorization.split(" ")[1]
    if (!token) {
        throw new NotFoundExption()
    }
    // console.log(token);

    const payload = jwt.verify(token,
        Tokentype == EnumToken.access ? ACCESS : REFRESH
    ) as jwt.JwtPayload & { email: string, _id: string | Types.ObjectId, jti: string, isVerified: Date }

    const user = await userModel.findById((payload._id))

    if (!user) {
        throw new UnathorizedException("not user")
    }
    if (!user.isVerified) {
        throw new UnathorizedException("confirm first!!")
    }



    const jti = payload.jti
    if (!jti) {
        throw new UnathorizedException("jwtid! not")
    }
    const session = await clients.get(SessionidKey(Object(user._id), jti))
    if (!session) {
        throw new UnathorizedException("session expired ! Login again")
    }


    return {
        user,
        jti: payload.jti
    }


}


export const authonticate = (roles: Number[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = req.user
        if (!user) {
            throw new UnathorizedException("you are not allowed to access this resource")
        }
        if (!roles.includes(user.role)) {
            throw new UnathorizedException("you are not allowed to access this resource")
        }

        next();
    };
};