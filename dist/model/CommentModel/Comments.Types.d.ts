import { HydratedDocument, Types } from "mongoose";
import { IReaction } from "../PostModel/Post.Types";
export interface IComment {
    content: String;
    attachment: String;
    postId: Types.ObjectId;
    commentId: Types.ObjectId;
    Tags: Types.ObjectId[];
    reaction: IReaction[];
    deletedAt: Date;
}
export type HComment = HydratedDocument<IComment>;
//# sourceMappingURL=Comments.Types.d.ts.map