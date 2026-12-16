import { Router } from "express";
import { validation } from "../../middelware/validation";
import { createpostSchema, listPostsSchema } from "./validdation";
import { auth } from "../../middelware/auth";
import PostServes from "./Post.serves";
import { Huser } from "../usermodel/user.types";
import Success from "../../utils/handler.Success";
import { StorageTyoeEnum, UploadeFaile } from "../../utils/multer/uploadesFile";
import { BadRequstExption } from "../../utils/erorHandler";
import { validationUser } from "../usermodel/validdation";
import { Types } from "mongoose";




export const PostRouter = Router()


const uploadAttachments = UploadeFaile({ StorageType: StorageTyoeEnum.MEMORY }).array("attachments")

export const Postroutes = {
    base: "/posts",           //base
    postes: "/"                // post || get
}








PostRouter.route(Postroutes.postes) // get post and add post 
    .post(auth, validation(createpostSchema), uploadAttachments, async (req, res) => {
        const files = req.files

        const body = req.body
        const { data } = await PostServes.createPost(req.user as Huser, body, files as Express.Multer.File[])
        Success(res,)
    })
    .get(auth, validation(listPostsSchema), async (req, res) => {
        const query = listPostsSchema.query.parse(req.query)
        const { data } = await PostServes.listPage(req.user as Huser, query)
        Success(res, data)
    })


