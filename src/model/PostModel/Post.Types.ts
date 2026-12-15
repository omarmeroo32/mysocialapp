import { Types } from "mongoose"
import { HydratedDocument } from "mongoose"



export enum ReactionEnum {
    like,
    love,
    Smail,
    angary,
    wow,
    sad
}


export interface IReaction {
    userid: Types.ObjectId
    type: ReactionEnum
}


export enum PostAvailabilityEnum {
    public,
    onlyme,
    friends
}




export interface IPost {
    content: string,
    attachments: string[]
    tages: Types.ObjectId[]
    allowComments: boolean
    availability: PostAvailabilityEnum
    Reaction: IReaction[]
    deletedAt: Date
}


export type HPost = HydratedDocument<IPost>