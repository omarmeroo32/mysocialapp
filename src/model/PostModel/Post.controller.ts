import { Router } from "express";
import { validation } from "../../middelware/validation";
import { createpostSchema } from "./validdation";
import { auth } from "../../middelware/auth";
import PostServes from "./Post.serves";
import { Types } from "mongoose";
import { Huser } from "../usermodel/user.types";
import Success from "../../utils/handler.Success";
import multer from "multer";
import { StorageTyoeEnum, UploadeFaile } from "../../utils/multer/uploadesFile";
import { BadRequstExption } from "../../utils/erorHandler";




export const PostRouter = Router()


export const Postroutes = {
    base: "/posts",           //base
    postes: "/all"                // post || get
}


const uploadAttachments = UploadeFaile({ StorageType: StorageTyoeEnum.MEMORY }).single("attachments")






PostRouter.post(Postroutes.postes, auth, uploadAttachments, async (req, res) => {

    //   const userid = req.user?._id as Types.ObjectId
    const data = await PostServes.uploadfiles(req.user as Huser, req.file as Express.Multer.File)
    console.log(data)
    Success(res, data)
})