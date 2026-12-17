import { NextFunction, Request, Response } from "express"
import { imageMimType, StorageTyoeEnum } from "./uploadesFile"
import { fileTypeFromBuffer, fileTypeFromFile } from "file-type"
import { BadRequstExption, NotFoundExption } from "../erorHandler"
import fs from "fs/promises";





export const checkFile = (StorageType: StorageTyoeEnum) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        if (!req.file) {
            throw new NotFoundExption("not found files")
        }
        const file = req.file as Express.Multer.File
        let data
        if (StorageType == StorageTyoeEnum.HARD) {
            data = await fileTypeFromFile(file.path)
            if (!data) {
                throw new NotFoundExption("file is not NoT-Found")
            }
            const mimtype = data.mime
            if (!imageMimType.includes(mimtype)) {
                await fs.unlink(file.path)
                throw new BadRequstExption("the file is courract")

            }
        } else {
            data = await fileTypeFromBuffer(file.buffer)
            if (!data) {
                throw new NotFoundExption("not found file")
            }
            if (!imageMimType.includes(data.mime)) {
                throw new BadRequstExption("the file is courract")
            }

        }
        next()
    }
}