"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepo = void 0;
const user_1 = require("../Db/model/user");
const base_repo_1 = require("./base.repo");
class UserRepo extends base_repo_1.BseRepo {
    constructor() {
        super(user_1.userModel);
    }
    async findByEmail(email) {
        return await this.model.findOne({ email });
    }
}
exports.UserRepo = UserRepo;
//# sourceMappingURL=user.repo%20copy.js.map