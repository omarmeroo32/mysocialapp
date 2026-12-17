import { NextFunction, Request, Response } from "express";
import { StorageTyoeEnum } from "./uploadesFile";
export declare const checkFile: (StorageType: StorageTyoeEnum) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=cheackFile.d.ts.map