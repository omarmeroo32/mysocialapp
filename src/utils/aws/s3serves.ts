import { ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { ACCESS_KEY, APPLICTION_NAME, BUCKUP_NAME, REGIAN, SECRIT_ACCESS_KEY } from "../../config";
import { nanoid } from "nanoid";
import { file, string } from "zod";
import { BadRequstExption } from "../erorHandler";
import { NodeHttpHandler } from "@smithy/node-http-handler";




class s3Config {
    private s3Client: S3Client

    constructor() {
        this.s3Client = new S3Client({
            region: REGIAN,
            credentials: {
                accessKeyId: ACCESS_KEY,
                secretAccessKey: SECRIT_ACCESS_KEY,
            }, requestHandler: new NodeHttpHandler({
                connectionTimeout: 5000,
                requestTimeout: 120000,
                throwOnRequestTimeout: true,
            }),
            maxAttempts: 1,
        })
    }

    private CreateKey(path: string, name: string) {
        return `${APPLICTION_NAME}-${nanoid(10)}-${path}-${name}`

    }


    async uploadFile(
        {
            Bucket = BUCKUP_NAME,
            path = "public",
            file,
            ACL = ObjectCannedACL.private
        }: {
            Bucket?: string,
            path?: string,
            file: Express.Multer.File,
            ACL?: ObjectCannedACL
        }
    ) {
        const command = new PutObjectCommand({
            Bucket,
            Key: this.CreateKey(path, file.originalname),
            ACL,
            Body: file.buffer,
            ContentType: file.mimetype
        })
        await this.s3Client.send(command)
        if (!command.input.Key) {
            throw new BadRequstExption("file interrupted")
        }
        return command.input.Key
    }




    async UploadFiles({
        path = "public",
        files,
        Bucket = BUCKUP_NAME,
        ACL = ObjectCannedACL.private
    }: {
        path: string,
        files: Express.Multer.File[],
        Bucket?: string,
        ACL?: ObjectCannedACL
    }) {


        const keys: string[] = []
        //UploadFiles
        for (const file of files) {
            const key = await this.uploadFile({
                Bucket,
                path,
                ACL,
                file
            })
            keys.push(key)
        }

        return keys

        // console.log("1")
        // const commend = new PutObjectCommand({
        //     Bucket,
        //     Key: this.CreateKey(path, file.originalname),
        //     Body: file.buffer,
        //     ContentType: file.mimetype,
        //     ACL
        // })
        // console.log("1.5")
        // try {
        //     await this.s3Client.send(commend)
        // } catch (error) {
        //     throw new BadRequstExption("cant send")
        // }

        // if (!commend.input.Key) {
        //     throw new BadRequstExption("file is not found")
        // }
        // console.log("2")
        // return commend.input.Key
    }




}





export default new s3Config