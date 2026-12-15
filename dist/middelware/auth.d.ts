import { Huser } from "../model/usermodel/user.types";
import type { NextFunction, Request, Response } from "express";
declare module "express-serve-static-core" {
    interface Request {
        user?: Huser;
        jti?: string;
    }
}
export declare const auth: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const authonticate: (roles: Number[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.d.ts.map