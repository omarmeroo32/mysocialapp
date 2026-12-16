import z from "zod";
import { PostAvailabilityEnum, ReactionEnum } from "./Post.Types";
export declare const MAX_POST_ATTACHMENTS = 5;
export declare const postFields: {
    content: z.ZodString;
    availability: z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodEnum<typeof PostAvailabilityEnum>>;
    allowComments: z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>;
    tags: z.ZodPreprocess<z.ZodArray<z.ZodString>, unknown>;
    removeAttachments: z.ZodPreprocess<z.ZodArray<z.ZodString>, unknown>;
    reaction: z.ZodEnum<typeof ReactionEnum>;
    id: z.ZodString;
};
export declare const createpostSchema: {
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        availability: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodEnum<typeof PostAvailabilityEnum>>>;
        allowComments: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
        tags: z.ZodOptional<z.ZodPreprocess<z.ZodArray<z.ZodString>, unknown>>;
    }, z.core.$strict>;
};
export declare const listPostsSchema: {
    query: z.ZodObject<{
        page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        userId: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
};
export declare const UpdatePost: {
    params: z.ZodObject<{
        postid: z.ZodString;
    }, z.core.$strict>;
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        availability: z.ZodOptional<z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodEnum<typeof PostAvailabilityEnum>>>;
        allowComments: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodCodec<z.ZodString, z.ZodBoolean>]>>;
        tags: z.ZodOptional<z.ZodPreprocess<z.ZodArray<z.ZodString>, unknown>>;
        removeAttchment: z.ZodOptional<z.ZodPreprocess<z.ZodArray<z.ZodString>, unknown>>;
    }, z.core.$strict>;
};
export type UpdatePost = z.infer<typeof UpdatePost.body>;
export type listPostsData = z.infer<typeof listPostsSchema.query>;
export type TCreatePost = z.infer<typeof createpostSchema.body>;
export declare const reactPostSchema: {
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
    body: z.ZodObject<{
        reaction: z.ZodEnum<typeof ReactionEnum>;
    }, z.core.$strict>;
};
export type reactPostData = z.infer<typeof reactPostSchema.body>;
//# sourceMappingURL=validdation.d.ts.map