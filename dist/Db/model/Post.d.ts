import { Schema, Types } from "mongoose";
import { IPost, IReaction, ReactionEnum } from "../../model/PostModel/Post.Types";
export declare const reactionSchema: Schema<IReaction, import("mongoose").Model<IReaction, any, any, any, any, any, IReaction & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IReaction, import("mongoose").Document<unknown, {}, IReaction, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IReaction & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    userid?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, IReaction, import("mongoose").Document<unknown, {}, IReaction, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IReaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    type?: import("mongoose").SchemaDefinitionProperty<ReactionEnum, IReaction, import("mongoose").Document<unknown, {}, IReaction, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IReaction & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IReaction>;
export declare const PostModel: import("mongoose").Model<IPost, {}, {}, {}, import("mongoose").Document<unknown, {}, IPost, {}, import("mongoose").DefaultSchemaOptions> & IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=Post.d.ts.map