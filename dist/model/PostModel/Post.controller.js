"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Postroutes = exports.PostRouter = void 0;
const express_1 = require("express");
const validation_1 = require("../../middelware/validation");
const validdation_1 = require("./validdation");
const auth_1 = require("../../middelware/auth");
const Post_serves_1 = __importDefault(require("./Post.serves"));
const handler_Success_1 = __importDefault(require("../../utils/handler.Success"));
const uploadesFile_1 = require("../../utils/multer/uploadesFile");
const erorHandler_1 = require("../../utils/erorHandler");
exports.PostRouter = (0, express_1.Router)();
exports.Postroutes = {
    base: "/posts", //base
    postes: "/all" // post || get
};
const uploadAttachments = (0, uploadesFile_1.UploadeFaile)({ StorageType: uploadesFile_1.StorageTyoeEnum.MEMORY }).array("attachments");
exports.PostRouter.post(exports.Postroutes.postes, auth_1.auth, uploadAttachments, (0, validation_1.validation)(validdation_1.createpostSchema), async (req, res) => {
    if (!Array.isArray(req.files)) {
        throw new erorHandler_1.BadRequstExption("attachments must be uploaded as an array");
    }
    const data = await Post_serves_1.default.createPost(req.user, req.body, req.files);
    (0, handler_Success_1.default)(res, data.data, 201, "post created successfully");
});
exports.PostRouter.get(exports.Postroutes.postes, auth_1.auth, async (req, res) => {
    const data = await Post_serves_1.default.getPosts(req.user);
    (0, handler_Success_1.default)(res, data.data);
});
//# sourceMappingURL=Post.controller.js.map