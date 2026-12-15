import { IUser } from "../model/usermodel/user.types";
import { BseRepo } from "./base.repo";
export declare class UserRepo extends BseRepo<IUser> {
    constructor();
    findByEmail(email: string): Promise<(import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
//# sourceMappingURL=user.repo%20copy.d.ts.map