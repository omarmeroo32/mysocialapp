import { Types } from "mongoose";
import { IPost } from "./Post.Types";
import { TCreatePost } from "./validdation";
import { UploadeFaile } from "../../utils/multer/uploadesFile";
import { Huser } from "../usermodel/user.types";
import { R2Serves } from "../../utils/cloudefliareR2";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { BUket, PAPLIC } from "../../config";
import { keyof } from "zod";




// export interface uploadfile {
//     buffer: Buffer,
//     originalname: string,
//     mimetype: string

// }



export class PostServes {



    async uploadfiles(user: Huser, file: Express.Multer.File) {
        // if (file == undefined)  ;
        const filename = `${Date.now()}/${user.id}`

        const commend = new PutObjectCommand({
            Bucket: BUket,
            Key: filename,
            Body: file.buffer,
            ContentType: file.mimetype
        })


        await R2Serves.send(commend)

        return {
            data: {
                key: filename,
                url: `${PAPLIC}/${filename}`
            }

        }
    }

}



export default new PostServes()