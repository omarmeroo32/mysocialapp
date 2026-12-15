import type { Types } from "mongoose";
export declare const prifex: (userId: string | Types.ObjectId) => string;
export declare const confirmEmailOtp: (userId: string | Types.ObjectId) => string;
export declare const resendKey: (userId: string | Types.ObjectId) => string;
export declare const attpmt: (userId: string | Types.ObjectId) => string;
export declare const blockCountKey: (userId: string | Types.ObjectId) => string;
export declare const blockKey: (userId: string | Types.ObjectId) => string;
export declare const SessionidPerfex: (userId: string | Types.ObjectId) => string;
export declare const SessionidKey: (userId: string | Types.ObjectId, jwit: string) => string;
//# sourceMappingURL=redis.server.d.ts.map