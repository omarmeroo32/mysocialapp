"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_s3_1 = require("@aws-sdk/client-s3");
const config_1 = require("../../config");
const nanoid_1 = require("nanoid");
const erorHandler_1 = require("../erorHandler");
class s3Config {
    s3Client;
    constructor() {
        this.s3Client = new client_s3_1.S3Client({
            region: config_1.REGIAN,
            credentials: {
                accessKeyId: config_1.ACCESS_KEY,
                secretAccessKey: config_1.SECRIT_ACCESS_KEY,
            }
        });
    }
    CreateKey(path, name) {
        return `${config_1.APPLICTION_NAME}-${(0, nanoid_1.nanoid)(10)}-${path}-${name}`;
    }
    async UploadFile({ path = "public", file, Bucket = config_1.BUCKUP_NAME, ACL = client_s3_1.ObjectCannedACL.private }) {
        console.log("1");
        const commend = new client_s3_1.PutObjectCommand({
            Bucket,
            Key: this.CreateKey(path, file.originalname),
            Body: file.buffer,
            ContentType: file.mimetype,
            ACL
        });
        console.log("1.5");
        try {
            await this.s3Client.send(commend);
        }
        catch (error) {
            console.log("s3 err", error);
        }
        if (!commend.input.Key) {
            throw new erorHandler_1.BadRequstExption("file is not found");
        }
        console.log("2");
        return commend.input.Key;
    }
}
exports.default = new s3Config;
//# sourceMappingURL=s3serves.js.map