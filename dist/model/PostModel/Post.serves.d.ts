import { Huser } from "../usermodel/user.types";
export declare class PostServes {
    uploadfiles(user: Huser, file: Express.Multer.File): Promise<{
        data: {
            key: string;
            url: string;
        };
    }>;
}
declare const _default: PostServes;
export default _default;
//# sourceMappingURL=Post.serves.d.ts.map