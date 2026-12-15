import { Types } from "mongoose";
import { IPost } from "./Post.Types";
import { listPostsData, TCreatePost, UpdatePost } from "./validdation";
import { Huser } from "../usermodel/user.types";
export declare class PostServes {
    private userRepo;
    private FirndRepo;
    private PostRepo;
    private readonly populate;
    uploadAttachments(user: Huser, files: Express.Multer.File[]): Promise<string[]>;
    private getFriendIds;
    validattags(user: Huser, tages: string[]): Promise<Types.ObjectId[]>;
    private visibilityFilter;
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
    getPosts(user: Huser): Promise<{
        data: {
            posts: (import("mongoose").Document<unknown, {}, IPost, {}, import("mongoose").DefaultSchemaOptions> & IPost & {
                _id: Types.ObjectId;
            } & {
                __v: number;
            } & {
                id: string;
            })[];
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
    updatePost(user: Huser, postId: string, data: UpdatePost, file: Express.Multer.File[]): Promise<void>;
}
declare const _default: PostServes;
export default _default;
//# sourceMappingURL=Post.serves.d.ts.map