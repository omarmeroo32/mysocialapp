"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrindRepo = void 0;
const Frind_Requst_1 = require("../Db/model/Frind.Requst");
const base_repo_1 = require("./base.repo");
class FrindRepo extends base_repo_1.BseRepo {
    constructor() {
        super(Frind_Requst_1.FrindRequstModel);
    }
}
exports.FrindRepo = FrindRepo;
//# sourceMappingURL=FrindRequst.repo.js.map