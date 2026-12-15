"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostServes = void 0;
const mongoose_1 = require("mongoose");
const user_types_1 = require("../usermodel/user.types");
const erorHandler_1 = require("../../utils/erorHandler");
const FrindRequst_repo_1 = require("../../repo/FrindRequst.repo");
const user_repo_1 = require("../../repo/user.repo");
const s3serves_1 = __importDefault(require("../../utils/aws/s3serves"));
const Post_Repo_1 = require("../../repo/Post.Repo");
const Post_Types_1 = require("./Post.Types");
// export interface uploadfile {
//     buffer: Buffer,
//     originalname: string,
//     mimetype: string
// }
const AUTHOR_FIELDS = "firstName lastName userName profileImage";
class PostServes {
    userRepo = new user_repo_1.UserRepo();
    FirndRepo = new FrindRequst_repo_1.FrindRepo();
    PostRepo = new Post_Repo_1.PostRepo();
    populate = [
        { path: "createdBy", select: AUTHOR_FIELDS },
        { path: "tags", select: AUTHOR_FIELDS }
    ];
    async uploadAttachments(user, files) {
        if (!files.length) {
            return [];
        }
        return await s3serves_1.default.UploadFiles({
            path: `${user._id}/posts`,
            files
        });
    }
    async getFriendIds(userId) {
        const requests = await this.FirndRepo.find({
            $or: [
                { from: userId },
                { to: userId }
            ],
            status: user_types_1.RequstFrindEnum.accepted
        });
        return requests.map((req) => req.from.equals(userId) ? req.to : req.from);
    }
    async validattags(user, tages) {
        const ids = [...new Set(tages)].filter((id) => !user._id.equals(id));
        if (ids.length) {
            const users = await this.userRepo.find({ _id: { $in: ids } });
            if (users.length != ids.length) {
                throw new erorHandler_1.NotFoundExption("some tagges not found!");
            }
        }
        return ids.map((id) => new mongoose_1.Types.ObjectId(id));
    }
    async visibilityFilter(user) {
        const frindesid = await this.getFriendIds(user._id);
        return {
            $or: [
                { availability: Post_Types_1.PostAvailabilityEnum.public },
                { createdBy: user._id },
                {
                    availability: Post_Types_1.PostAvailabilityEnum.friends,
                    createdBy: { $in: frindesid }
                },
                { availability: Post_Types_1.PostAvailabilityEnum.onlyme, tags: user._id }
            ]
        };
    }
    async createPost(user, data, files = []) {
        if (!data.content && !files.length) {
            throw new erorHandler_1.BadRequstExption("post must have a content or file!");
        }
        const tags = data.tags ? await this.validattags(user, data.tags) : [];
        const attachments = await this.uploadAttachments(user, files);
        const postData = {
            createdBy: user._id,
            attachments,
            tags
        };
        if (data.content != undefined)
            postData.content = data.content;
        if (data.availability != undefined)
            postData.availability = data.availability;
        if (data.allowComments != undefined)
            postData.allowComments = data.allowComments;
        const post = await this.PostRepo.create(postData);
        return { data: { post } };
    }
    async listPage(user, { page, limit, userId }) {
        const filter = await this.visibilityFilter(user);
        if (userId) {
            filter.createdBy = new mongoose_1.Types.ObjectId(userId);
        }
        const [posts, total] = await Promise.all([
            this.PostRepo.find(filter, {
                skip: (page - 1) * limit,
                limit,
                sort: { createdAt: -1 },
                populate: this.populate
            }),
            this.PostRepo.countDocuments(filter)
        ]);
        return {
            data: {
                posts,
                pagination: {
                    page,
                    limit,
                    total,
                    pages: Math.ceil(total / limit)
                }
            }
        };
    }
    async getPosts(user) {
        const filter = await this.visibilityFilter(user);
        const posts = await this.PostRepo.find(filter, {
            sort: { createdAt: -1 }
        });
        return { data: { posts } };
    }
    async getPost(user, postId) {
        const post = await this.PostRepo.find({ _id: postId, ...await this.visibilityFilter(user) }, { populate: this.populate });
        if (!post) {
            throw new erorHandler_1.NotFoundExption("Not-Found-Thposts");
        }
        return { data: { post } };
    }
    async updatePost(user, postId, data, file) {
        if (!Object.keys(data) && !file.length) {
            throw new erorHandler_1.NotFoundExption("the content in failed");
        }
    }
}
exports.PostServes = PostServes;
exports.default = new PostServes();
//# sourceMappingURL=Post.serves.js.map