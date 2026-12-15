"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createpostSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const Post_Types_1 = require("./Post.Types");
exports.createpostSchema = {
    body: zod_1.default.object({
        content: zod_1.default.string(),
        attachments: zod_1.default.string().array(),
        tages: zod_1.default.object(),
        allowComments: zod_1.default.boolean(),
        availability: zod_1.default.enum(Post_Types_1.PostAvailabilityEnum),
        Reaction: zod_1.default.object()
    })
};
//# sourceMappingURL=validdation.js.map