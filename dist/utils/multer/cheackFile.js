"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkFile = void 0;
const uploadesFile_1 = require("./uploadesFile");
const file_type_1 = require("file-type");
const erorHandler_1 = require("../erorHandler");
const promises_1 = __importDefault(require("fs/promises"));
const checkFile = (StorageType) => {
    return async (req, res, next) => {
        if (!req.file) {
            throw new erorHandler_1.NotFoundExption("not found files");
        }
        const file = req.file;
        let data;
        if (StorageType == uploadesFile_1.StorageTyoeEnum.HARD) {
            data = await (0, file_type_1.fileTypeFromFile)(file.path);
            if (!data) {
                throw new erorHandler_1.NotFoundExption("file is not NoT-Found");
            }
            const mimtype = data.mime;
            if (!uploadesFile_1.imageMimType.includes(mimtype)) {
                await promises_1.default.unlink(file.path);
                throw new erorHandler_1.BadRequstExption("the file is courract");
            }
        }
        else {
            data = await (0, file_type_1.fileTypeFromBuffer)(file.buffer);
            if (!data) {
                throw new erorHandler_1.NotFoundExption("not found file");
            }
            if (!uploadesFile_1.imageMimType.includes(data.mime)) {
                throw new erorHandler_1.BadRequstExption("the file is courract");
            }
        }
        next();
    };
};
exports.checkFile = checkFile;
//# sourceMappingURL=cheackFile.js.map