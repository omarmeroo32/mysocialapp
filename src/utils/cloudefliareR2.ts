import { ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { ACCESSR2, APPLICATION_NAME, BUket, END, PAPLIC, SECRETKEY } from "../config";
import { nanoid } from "nanoid";
import { BadRequstExption } from "./erorHandler";
import { Huser } from "../model/usermodel/user.types";



export const R2Serves = new S3Client({
    region: "auto",
    endpoint: END,

    credentials: {
        accessKeyId: ACCESSR2,
        secretAccessKey: SECRETKEY
    }
})




interface uploadfile {
    buffer: Buffer,
    originaIname: string,
    mimtype: string
}

// export const uploadfiles = async (user: Huser, file: uploadfile) => {
//     const filename = `${Date.now()}/${user.id}`

//     const commend = new PutObjectCommand({
//         Bucket: BUket,
//         Key: filename,
//         Body: file.buffer,
//         ContentType: file.mimtype
//     })


//     await R2Serves.send(commend)

//     return {
//         key: filename,
//         url: `${PAPLIC}/${filename}`
//     }
// }
// export class R2file {


//     private R2Client: S3Client
//     constructor() {
//         this.R2Client = new S3Client({
//             region: "auto",
//             endpoint: END,

//             credentials: {
//                 accessKeyId: ACCESSR2,
//                 secretAccessKey: SECRETKEY
//             }
//         })
//     }


//     private key(path: string, name: string) {
//         return `${APPLICATION_NAME}/${nanoid(10)}-${path}/${name}`
//     }


//     async uploadFile(
//         {
//             Bucket = BUket,
//             path = "public",
//             file,
//             ACL = ObjectCannedACL.private
//         }: {
//             Bucket?: string,
//             path?: string,
//             file: Express.Multer.File,
//             ACL?: ObjectCannedACL
//         }
//     ) {
//         const command = new PutObjectCommand({
//             Bucket,
//             Key: this.key(path, file.originalname),
//             ACL,
//             Body: file.buffer,
//             ContentType: file.mimetype
//         })
//         await this.R2Client.send(command)
//         if (!command.input.Key) {
//             throw new BadRequstExption("file interrupted")
//         }
//         return command.input.Key
//     }

// }



// export default new R2file