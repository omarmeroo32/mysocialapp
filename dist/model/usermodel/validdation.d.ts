import { z } from "zod";
import { EnumGender, Enumprovaid, EnumRole } from "./user.types.js";
export declare const validationUser: {
    body: z.ZodObject<{
        firstname: z.ZodString;
        LastName: z.ZodString;
        phone: z.ZodString;
        username: z.ZodString;
        role: z.ZodEnum<typeof EnumRole>;
        Gander: z.ZodEnum<typeof EnumGender>;
        passwerd: z.ZodCoercedString<unknown>;
        provaid: z.ZodEnum<typeof Enumprovaid>;
        email: z.ZodEmail;
        age: z.ZodCoercedNumber<unknown>;
        otp: z.ZodString;
    }, z.core.$strip>;
};
export type TSghinUp = z.infer<typeof validationUser.body>;
export declare const forgitPassword: {
    body: z.ZodObject<{
        email: z.ZodString;
        passwerd: z.ZodString;
        otp: z.ZodString;
    }, z.core.$strip>;
};
export type Tpasswerd = z.infer<typeof validationUser.body>;
export declare const validationUserLogin: {
    body: z.ZodObject<{
        passwerd: z.ZodCoercedString<unknown>;
        idntfair: z.ZodString;
    }, z.core.$strip>;
};
export declare const RequstFrindsSchema: {
    body: z.ZodObject<{
        to: z.ZodString;
    }, z.core.$strict>;
};
export type TSendRequstData = z.infer<typeof RequstFrindsSchema.body>;
export type TLogin = z.infer<typeof validationUserLogin.body>;
//# sourceMappingURL=validdation.d.ts.map