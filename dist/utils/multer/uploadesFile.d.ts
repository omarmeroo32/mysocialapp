import multer from "multer";
export declare enum StorageTyoeEnum {
    HARD = 0,
    MEMORY = 1
}
export declare const imageMimType: string[];
export declare const UploadeFaile: ({ dest, StorageType }: {
    dest?: string;
    StorageType?: StorageTyoeEnum;
}) => multer.Multer;
//# sourceMappingURL=uploadesFile.d.ts.map