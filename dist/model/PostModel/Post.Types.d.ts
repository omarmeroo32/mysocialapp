import { Types } from "mongoose";
import { HydratedDocument } from "mongoose";
export declare enum ReactionEnum {
    like = 0,
    love = 1,
    Smail = 2,
    angary = 3,
    wow = 4,
    sad = 5
}
export interface IReaction {
    userid: Types.ObjectId;
    type: ReactionEnum;
}
export declare enum PostAvailabilityEnum {
    public = 0,
    onlyme = 1,
    friends = 2
}
export interface IPost {
    createdBy: Types.ObjectId;
    content: string;
    attachments: string[];
    tags: Types.ObjectId[];
    allowComments: boolean;
    availability: PostAvailabilityEnum;
    Reaction: IReaction[];
    deletedAt: Date;
    updatedBy: Types.ObjectId;
    DeletedBy: Types.ObjectId;
}
export type HPost = HydratedDocument<IPost>;
//# sourceMappingURL=Post.Types.d.ts.map