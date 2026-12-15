"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostRepo = void 0;
const Post_1 = require("../Db/model/Post");
const base_repo_1 = require("./base.repo");
class PostRepo extends base_repo_1.BseRepo {
    constructor() {
        super(Post_1.PostModel);
    }
}
exports.PostRepo = PostRepo;
//# sourceMappingURL=Post.Repo.js.map