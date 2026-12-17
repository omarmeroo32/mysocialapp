import multer, { diskStorage, memoryStorage } from "multer";
import fs from "fs/promises"
import { fileTypeFromFile } from "file-type";
import { BadRequstExption, NotFoundExption } from "../erorHandler";

export enum StorageTyoeEnum {
    HARD,
    MEMORY
}

export const imageMimType = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/svg+xml",
    "image/avif",
    "image/bmp",
    "image/tiff",
    "image/x-icon",
    "image/heic",
    "image/heif"
]


export const UploadeFaile = ({ dest = "/general", StorageType = StorageTyoeEnum.HARD }: {
    dest?: string,
    StorageType?: StorageTyoeEnum
}) => {

    let storage
    if (StorageType === StorageTyoeEnum.HARD) {

        storage = diskStorage({
            destination: async (req, file, cb) => {
                const userId = req.user?._id || ""
                const foldername = `./uplaodes/${dest}_${userId}`
                if (!imageMimType.includes(file.mimetype)) {
                    throw new BadRequstExption("file not inclouded")
                }
                // const {path} = file
                // const data = await fileTypeFromFile(path)
                // if(!data){
                //     throw new NotFoundExption("Not File Found")
                // }

                try {
                    await fs.access(foldername)
                } catch (error) {
                    await fs.mkdir(foldername, {
                        recursive: true
                    })
                }
                cb(null, foldername)
            },

            filename: (req, file, cb) => {
                const username = req.user?.username || ""
                const filename = username + "_" + Date.now() + "_" + file.originalname
                cb(null, filename)
            }
        })


    } else {
        storage = memoryStorage()
    }



    return multer({
        storage

    })
}