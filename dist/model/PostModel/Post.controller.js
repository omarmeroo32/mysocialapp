"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Postroutes = exports.PostRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../../middelware/auth");
const Post_serves_1 = __importDefault(require("./Post.serves"));
const handler_Success_1 = __importDefault(require("../../utils/handler.Success"));
const uploadesFile_1 = require("../../utils/multer/uploadesFile");
exports.PostRouter = (0, express_1.Router)();
exports.Postroutes = {
    base: "/posts", //base
    postes: "/all" // post || get
};
const uploadAttachments = (0, uploadesFile_1.UploadeFaile)({ StorageType: uploadesFile_1.StorageTyoeEnum.MEMORY }).single("attachments");
exports.PostRouter.post(exports.Postroutes.postes, auth_1.auth, uploadAttachments, async (req, res) => {
    //   const userid = req.user?._id as Types.ObjectId
    const data = await Post_serves_1.default.uploadfiles(req.user, req.file);
    console.log(data);
    (0, handler_Success_1.default)(res, data);
});
//# sourceMappingURL=Post.controller.js.map