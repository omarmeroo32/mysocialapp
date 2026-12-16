import { Types } from "mongoose"
import { HydratedDocument } from "mongoose"
import { postFields } from "./validdation"
import z from "zod"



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
    createdBy: Types.ObjectId
    content: string,
    attachments: string[]
    tags: Types.ObjectId[]
    allowComments: boolean
    availability: PostAvailabilityEnum
    Reaction: IReaction[]
    deletedAt: Date
    updatedBy: Types.ObjectId
    DeletedBy: Types.ObjectId
}







export type HPost = HydratedDocument<IPost>