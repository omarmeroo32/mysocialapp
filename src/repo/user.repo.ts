import { userModel } from "../Db/model/user";
import { IUser } from "../model/usermodel/user.types";
import { BseRepo } from "./base.repo";



export class UserRepo extends BseRepo<IUser> {
    constructor() {
        super(userModel)
    }
    async findByEmail(email: string) {
        return await this.model.findOne({ email })
    }
}