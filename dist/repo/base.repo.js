"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BseRepo = void 0;
class BseRepo {
    model;
    constructor(model) {
        this.model = model;
    }
    async find(filter, options) {
        const res = await this.model.find(filter, "", options);
        return res;
    }
    async findOne(filter) {
        return await this.model.findOne(filter);
    }
    async create(data) {
        return await this.model.create(data);
    }
    async countDocuments(filter) {
        return await this.model.countDocuments(filter);
    }
}
exports.BseRepo = BseRepo;
//# sourceMappingURL=base.repo.js.map