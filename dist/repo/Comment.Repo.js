"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentRepo = void 0;
const Comment_1 = require("../Db/model/Comment");
const base_repo_1 = require("./base.repo");
class CommentRepo extends base_repo_1.BseRepo {
    constructor() {
        super(Comment_1.commentModel);
    }
}
exports.CommentRepo = CommentRepo;
//# sourceMappingURL=Comment.Repo.js.map