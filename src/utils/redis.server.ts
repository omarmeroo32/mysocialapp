import type { Types } from "mongoose";


export const prifex = (userId: string | Types.ObjectId) => `user${userId}:otp`

export const confirmEmailOtp = (userId: string | Types.ObjectId) => `${prifex(userId)}:confirmOtp`

export const resendKey = (userId: string | Types.ObjectId) => `${prifex(userId)}:resendKey`
export const attpmt = (userId: string | Types.ObjectId) => `${prifex(userId)}:attpmt`
export const blockCountKey = (userId: string | Types.ObjectId) => `${prifex(userId)}:blockCount`
export const blockKey = (userId: string | Types.ObjectId) => `${prifex(userId)}:block`

export const SessionidPerfex = (userId: string | Types.ObjectId) => `user:${userId}:session`
export const SessionidKey = (userId: string | Types.ObjectId, jwit: string) => `${SessionidPerfex(userId)}:${jwit}`