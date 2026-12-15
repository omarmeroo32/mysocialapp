import { ObjectCannedACL } from "@aws-sdk/client-s3";
declare class s3Config {
    private s3Client;
    constructor();
    private CreateKey;
    UploadFile({ path, file, Bucket, ACL }: {
        path: string;
        file: Express.Multer.File;
        Bucket?: string;
        ACL?: ObjectCannedACL;
    }): Promise<string>;
}
declare const _default: s3Config;
export default _default;
//# sourceMappingURL=s3serves.d.ts.map