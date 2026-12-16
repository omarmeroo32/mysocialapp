import { model, Schema, Types } from "mongoose";
import { boolean, maxLength, minLength, trim } from "zod";
import { IPost, IReaction, PostAvailabilityEnum, ReactionEnum } from "../../model/PostModel/Post.Types";





export const reactionSchema = new Schema<IReaction>({
    userid: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    type: {
        type: Number,
        enum: ReactionEnum,
        required: true
    }
}, { _id: false })



const PostSchema = new Schema<IPost>({
    content: {
        type: String,
        trim: true,
        minLength: 1,
        maxLength: 500,
        require: function (this: IPost) {
            return !this.attachments?.length
        }

    },
    attachments: {
        type: [String],
        default: []
    },
    tags: [{
        type: Schema.Types.ObjectId,
        ref: "user"
    }],
    allowComments: {
        type: Boolean,
        default: true
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    availability: {
        type: Number,
        enum: PostAvailabilityEnum,
        default: PostAvailabilityEnum.public
    },
    updatedBy: {
        type: Schema.Types.ObjectId,
        ref: "user",
        // required: true
    },
    Reaction: {
        type: [reactionSchema],
        default: []
    },
    deletedAt: Date,
    DeletedBy: {
        type: Schema.Types.ObjectId,
        ref: "user",
        // required: true
    }
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})


PostSchema.pre(["findOne", "find", "findOneAndUpdate", "updateOne", "updateMany", "countDocuments"], function () {
    const query = this.getQuery()
    if (query.deletedAt === undefined) {
        this.setQuery({ ...query, deletedAt: { $exists: false } })
    }
})



export const PostModel = model<IPost>("Post", PostSchema)