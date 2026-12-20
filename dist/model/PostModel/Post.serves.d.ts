import { Types } from "mongoose";
import { IPost, ReactionEnum } from "./Post.Types";
import { listPostsData, reactPostData, TCreatePost, UpdatePost } from "./validdation";
import { Huser } from "../usermodel/user.types";
export declare class PostServes {
    private userRepo;
    private FirndRepo;
    private PostRepo;
    private CommentRepo;
    private readonly populate;
    private finsOnePost;
    private getFriendIds;
    private visibilityFilter;
    uploadAttachments(user: Huser, files: Express.Multer.File[]): Promise<string[]>;
    validattags(user: Huser, tages: string[]): Promise<Types.ObjectId[]>;
    createPost(user: Huser, data: TCreatePost, files?: Express.Multer.File[]): Promise<{
        data: {
            post: import("mongoose").Document<unknown, {}, IPost, {}, import("mongoose").DefaultSchemaOptions> & IPost & {
                _id: Types.ObjectId;
            } & {
                __v: number;
            } & {
                id: string;
            };
        };
    }>;
    listPage(user: Huser, { page, limit, userId }: listPostsData): Promise<{
        data: {
            posts: (import("mongoose").Document<unknown, {}, IPost, {}, import("mongoose").DefaultSchemaOptions> & IPost & {
                _id: Types.ObjectId;
            } & {
                __v: number;
            } & {
                id: string;
            })[];
            pagination: {
                page: number;
                limit: number;
                total: number;
                pages: number;
            };
        };
    }>;
    getPost(user: Huser, postId: string): Promise<{
        data: {
            post: (import("mongoose").Document<unknown, {}, IPost, {}, import("mongoose").DefaultSchemaOptions> & IPost & {
                _id: Types.ObjectId;
            } & {
                __v: number;
            } & {
                id: string;
            })[];
        };
    }>;
    updatePost(user: Huser, postId: string, data: UpdatePost, file: Express.Multer.File[]): Promise<{
        data: {
            post: import("mongoose").Document<unknown, {}, IPost, {}, import("mongoose").DefaultSchemaOptions> & IPost & {
                _id: Types.ObjectId;
            } & {
                __v: number;
            } & {
                id: string;
            };
        };
    }>;
    deletedPost(user: Huser, postId: string): Promise<{
        data: {};
    }>;
    react(user: Huser, postId: string, { reaction }: reactPostData): Promise<void>;
    private reactionSammry;
    ReactPipline(user: Huser, postId: string, { reaction }: reactPostData): Promise<{
        data: {
            reaction: ReactionEnum | null;
            reactionsCount: number;
            summary: Promise<Partial<Record<"Smail" | "angary" | "like" | "love" | "sad" | "wow", number>>>;
        };
    }>;
}
declare const _default: PostServes;
export default _default;
//# sourceMappingURL=Post.serves.d.ts.map