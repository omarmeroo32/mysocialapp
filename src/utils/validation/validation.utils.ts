import { isValidObjectId } from "mongoose"
import z from "zod"


export const isObject = () => {
    return z.string().refine((value) => isValidObjectId(value), "in-valid")
}