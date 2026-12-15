import { FrindRequstModel } from "../Db/model/Frind.Requst";
import { userModel } from "../Db/model/user";
import { IRequstFrind, IUser } from "../model/usermodel/user.types";
import { BseRepo } from "./base.repo";



export class FrindRepo extends BseRepo<IRequstFrind> {
    constructor() {
        super(FrindRequstModel)
    }

}