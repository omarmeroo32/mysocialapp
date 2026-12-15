import type { TLogin, Tpasswerd, TSghinUp } from "./validdation.js";
import { Types } from "mongoose";
import { Huser, RequstFrindEnum } from "./user.types.js";
export declare class userServes {
    private userRepo;
    private FirndRepo;
    SignUp(data: TSghinUp): Promise<{
        userinit: import("mongoose").Document<unknown, {}, import("./user.types.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("./user.types.js").IUser & {
            _id: Types.ObjectId;
        } & {
            __v: number;
        } & {
            id: string;
        };
    }>;
    confirmEmail(email: string, otp: string): Promise<void>;
    resetPassword(email: string): Promise<{
        data: {};
    }>;
    confirmPassword(data: Tpasswerd): Promise<{
        data: {
            firstname: string;
            LastName: string;
            phone: string;
            username: string;
            role: import("./user.types.js").EnumRole;
            Gander: import("./user.types.js").EnumGender;
            passwerd: string;
            provaid: import("./user.types.js").Enumprovaid;
            email: string;
            age: number;
            otp: string;
        };
    }>;
    reserndOtp(email: string): Promise<{
        data: {};
    }>;
    LogIn({ idntfair, passwerd }: TLogin): Promise<{
        data: {
            accesstoken: string;
            refreshtoken: string;
        };
    }>;
    sendFrindRequst(to: Types.ObjectId, from: Types.ObjectId): Promise<{
        data: {
            frindRequst: import("mongoose").Document<unknown, {}, import("./user.types.js").IRequstFrind, {}, import("mongoose").DefaultSchemaOptions> & import("./user.types.js").IRequstFrind & {
                _id: Types.ObjectId;
            } & {
                __v: number;
            } & {
                id: string;
            };
        };
    }>;
    SendFriendResponse(userId: Types.ObjectId, frindReq: Types.ObjectId, status: RequstFrindEnum.accepted | RequstFrindEnum.rejected): Promise<{
        data: {
            FrindRequst: import("mongoose").Document<unknown, {}, import("./user.types.js").IRequstFrind, {}, import("mongoose").DefaultSchemaOptions> & import("./user.types.js").IRequstFrind & {
                _id: Types.ObjectId;
            } & {
                __v: number;
            } & {
                id: string;
            };
        };
    }>;
    listFrindRequst(userid: Types.ObjectId): Promise<{
        data: {
            frind: Types.ObjectId[];
        };
    }>;
    updateProfailImage(user: Huser, file: Express.Multer.File): Promise<{
        data: {
            profileImage: string;
        };
    }>;
}
export declare const Userserves: userServes;
//# sourceMappingURL=user.serves.d.ts.map