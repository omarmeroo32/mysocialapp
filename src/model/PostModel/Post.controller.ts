import { Router } from "express";
import { validation } from "../../middelware/validation";
import { createpostSchema } from "./validdation";
import { auth } from "../../middelware/auth";
import PostServes from "./Post.serves";
import { Huser } from "../usermodel/user.types";
import Success from "../../utils/handler.Success";
import { StorageTyoeEnum, UploadeFaile } from "../../utils/multer/uploadesFile";
import { BadRequstExption } from "../../utils/erorHandler";




export const PostRouter = Router()


export const Postroutes = {
    base: "/posts",           //base
    postes: "/all"                // post || get
}


const uploadAttachments = UploadeFaile({ StorageType: StorageTyoeEnum.MEMORY }).array("attachments")




PostRouter.post(Postroutes.postes, auth, uploadAttachments, validation(createpostSchema), async (req, res) => {
    if (!Array.isArray(req.files)) {
        throw new BadRequstExption("attachments must be uploaded as an array")
    }
    const data = await PostServes.createPost(req.user as Huser, req.body, req.files)
    Success(res, data.data, 201, "post created successfully")
})

PostRouter.get(Postroutes.postes, auth, async (req, res) => {
    const data = await PostServes.getPosts(req.user as Huser)
    Success(res, data.data)
})