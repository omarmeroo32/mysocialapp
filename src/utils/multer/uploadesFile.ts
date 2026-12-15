import multer, { diskStorage, memoryStorage } from "multer";
import fs from "fs/promises"

export enum StorageTyoeEnum {
    HARD,
    MEMORY
}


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