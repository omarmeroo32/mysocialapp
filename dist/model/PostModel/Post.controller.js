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
exports.PostRouter = (0, express_1.Router)();
const uploadAttachments = (0, uploadesFile_1.UploadeFaile)({ StorageType: uploadesFile_1.StorageTyoeEnum.MEMORY }).array("attachments");
exports.Postroutes = {
    base: "/posts", //base
    postes: "/" // post || get
};
exports.PostRouter.route(exports.Postroutes.postes) // get post and add post 
    .post(auth_1.auth, (0, validation_1.validation)(validdation_1.createpostSchema), uploadAttachments, async (req, res) => {
    const files = req.files;
    const body = req.body;
    const { data } = await Post_serves_1.default.createPost(req.user, body, files);
    (0, handler_Success_1.default)(res);
})
    .get(auth_1.auth, (0, validation_1.validation)(validdation_1.listPostsSchema), async (req, res) => {
    const query = validdation_1.listPostsSchema.query.parse(req.query);
    const { data } = await Post_serves_1.default.listPage(req.user, query);
    (0, handler_Success_1.default)(res, data);
});
//# sourceMappingURL=Post.controller.js.map