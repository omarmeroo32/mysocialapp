import z from "zod";
import { PostAvailabilityEnum } from "./Post.Types";
export declare const createpostSchema: {
    body: z.ZodObject<{
        content: z.ZodString;
        attachments: z.ZodArray<z.ZodString>;
        tages: z.ZodObject<{}, z.core.$strip>;
        allowComments: z.ZodBoolean;
        availability: z.ZodEnum<typeof PostAvailabilityEnum>;
        Reaction: z.ZodObject<{}, z.core.$strip>;
    }, z.core.$strip>;
};
export type TCreatePost = z.infer<typeof createpostSchema.body>;
//# sourceMappingURL=validdation.d.ts.map