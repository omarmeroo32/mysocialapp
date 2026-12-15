import z from "zod";
import { PostAvailabilityEnum } from "./Post.Types";


export const createpostSchema = {
    body: z.object({
        content: z.string(),
        attachments: z.string().array(),
        tages: z.object(),
        allowComments: z.boolean(),
        availability: z.enum(PostAvailabilityEnum),
        Reaction: z.object()
    })
}


export type TCreatePost = z.infer<typeof createpostSchema.body>