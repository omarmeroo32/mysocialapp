"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModel = exports.reactionSchema = void 0;
const mongoose_1 = require("mongoose");
const Post_Types_1 = require("../../model/PostModel/Post.Types");
exports.reactionSchema = new mongoose_1.Schema({
    userid: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    type: {
        type: Number,
        enum: Post_Types_1.ReactionEnum,
        required: true
    }
}, { _id: false });
const PostSchema = new mongoose_1.Schema({
    content: {
        type: String,
        trim: true,
        minLength: 1,
        maxLength: 500,
        require: function () {
            return !this.attachments?.length;
        }
    },
    attachments: {
        type: [String],
        default: []
    },
    tags: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "user"
        }],
    allowComments: {
        type: Boolean,
        default: true
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    availability: {
        type: Number,
        enum: Post_Types_1.PostAvailabilityEnum,
        default: Post_Types_1.PostAvailabilityEnum.public
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
        // required: true
    },
    Reaction: {
        type: [exports.reactionSchema],
        default: []
    },
    deletedAt: Date,
    DeletedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
        // required: true
    }
}, {
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});
PostSchema.pre(["findOne", "find", "findOneAndUpdate", "updateOne", "updateMany", "countDocuments"], function () {
    const query = this.getQuery();
    if (query.deletedAt === undefined) {
        this.setQuery({ ...query, deletedAt: { $exists: false } });
    }
});
exports.PostModel = (0, mongoose_1.model)("Post", PostSchema);
//# sourceMappingURL=Post.js.map