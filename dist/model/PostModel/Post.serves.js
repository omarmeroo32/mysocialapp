"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostServes = void 0;
const cloudefliareR2_1 = require("../../utils/cloudefliareR2");
const client_s3_1 = require("@aws-sdk/client-s3");
const config_1 = require("../../config");
// export interface uploadfile {
//     buffer: Buffer,
//     originalname: string,
//     mimetype: string
// }
class PostServes {
    async uploadfiles(user, file) {
        // if (file == undefined)  ;
        const filename = `${Date.now()}/${user.id}`;
        const commend = new client_s3_1.PutObjectCommand({
            Bucket: config_1.BUket,
            Key: filename,
            Body: file.buffer,
            ContentType: file.mimetype
        });
        await cloudefliareR2_1.R2Serves.send(commend);
        return {
            data: {
                key: filename,
                url: `${config_1.PAPLIC}/${filename}`
            }
        };
    }
}
exports.PostServes = PostServes;
exports.default = new PostServes();
//# sourceMappingURL=Post.serves.js.map