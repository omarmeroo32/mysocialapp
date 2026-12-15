"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authonticate = exports.auth = void 0;
const erorHandler_1 = require("../utils/erorHandler");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const user_1 = require("../Db/model/user");
const Redis_connect_1 = require("../Db/Redis.connect");
const redis_server_1 = require("../utils/redis.server");
// import { NextFunction, Request, Response } from "express"
var EnumToken;
(function (EnumToken) {
    EnumToken[EnumToken["access"] = 0] = "access";
    EnumToken[EnumToken["refresh"] = 1] = "refresh";
})(EnumToken || (EnumToken = {}));
const auth = async (req, res, next) => {
    const { authorization } = req.headers;
    const { user, jti } = await deecoding({ authorization });
    req.user = user;
    req.jti = jti;
    next();
};
exports.auth = auth;
const deecoding = async ({ authorization, Tokentype = EnumToken.access }) => {
    if (!authorization) {
        throw new erorHandler_1.BadRequstExption("auth undfaine");
    }
    const token = authorization.split(" ")[1];
    if (!token) {
        throw new erorHandler_1.NotFoundExption();
    }
    // console.log(token);
    const payload = jsonwebtoken_1.default.verify(token, Tokentype == EnumToken.access ? config_1.ACCESS : config_1.REFRESH);
    const user = await user_1.userModel.findById((payload._id));
    if (!user) {
        throw new erorHandler_1.UnathorizedException("not user");
    }
    if (!user.isVerified) {
        throw new erorHandler_1.UnathorizedException("confirm first!!");
    }
    const jti = payload.jti;
    if (!jti) {
        throw new erorHandler_1.UnathorizedException("jwtid! not");
    }
    const session = await Redis_connect_1.clients.get((0, redis_server_1.SessionidKey)(Object(user._id), jti));
    if (!session) {
        throw new erorHandler_1.UnathorizedException("session expired ! Login again");
    }
    return {
        user,
        jti: payload.jti
    };
};
const authonticate = (roles) => {
    return (req, res, next) => {
        const user = req.user;
        if (!user) {
            throw new erorHandler_1.UnathorizedException("you are not allowed to access this resource");
        }
        if (!roles.includes(user.role)) {
            throw new erorHandler_1.UnathorizedException("you are not allowed to access this resource");
        }
        next();
    };
};
exports.authonticate = authonticate;
//# sourceMappingURL=auth.js.map