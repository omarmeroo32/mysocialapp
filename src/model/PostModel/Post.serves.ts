import { QueryFilter, Types } from "mongoose";
import { IPost } from "./Post.Types";
import { listPostsData, TCreatePost, UpdatePost } from "./validdation";
import { Huser, RequstFrindEnum } from "../usermodel/user.types";
import { BadRequstExption, NotFoundExption } from "../../utils/erorHandler";
import { FrindRepo } from "../../repo/FrindRequst.repo";
import { UserRepo } from "../../repo/user.repo";
import s3serves from "../../utils/aws/s3serves";
import { PostRepo } from "../../repo/Post.Repo";
import { PostAvailabilityEnum } from "./Post.Types";




// export interface uploadfile {
//     buffer: Buffer,
//     originalname: string,
//     mimetype: string

// }

const AUTHOR_FIELDS = "firstName lastName userName profileImage"

export class PostServes {
    private userRepo = new UserRepo()
    private FirndRepo = new FrindRepo()
    private PostRepo = new PostRepo()

    private readonly populate = [
        { path: "createdBy", select: AUTHOR_FIELDS },
        { path: "tags", select: AUTHOR_FIELDS }
    ]


    async uploadAttachments(user: Huser, files: Express.Multer.File[]) {
        if (!files.length) {
            return []
        }
        return await s3serves.UploadFiles({
            path: `${user._id}/posts`,
            files
        })
    }


    private async getFriendIds(userId: Types.ObjectId) {
        const requests = await this.FirndRepo.find({
            $or: [
                { from: userId },
                { to: userId }
            ],
            status: RequstFrindEnum.accepted
        })
        return requests.map((req) => req.from.equals(userId) ? req.to : req.from)
    }


    async validattags(user: Huser, tages: string[]) {
        const ids = [...new Set(tages)].filter((id) => !user._id.equals(id))
        if (ids.length) {
            const users = await this.userRepo.find({ _id: { $in: ids } })
            if (users.length != ids.length) {
                throw new NotFoundExption("some tagges not found!")
            }
        }
        return ids.map((id) => new Types.ObjectId(id))
    }

    private async visibilityFilter(user: Huser): Promise<QueryFilter<IPost>> {
        const frindesid = await this.getFriendIds(user._id)
        return {
            $or: [
                { availability: PostAvailabilityEnum.public },
                { createdBy: user._id },
                {
                    availability: PostAvailabilityEnum.friends,
                    createdBy: { $in: frindesid }
                },
                { availability: PostAvailabilityEnum.onlyme, tags: user._id }
            ]
        }
    }



    async createPost(user: Huser, data: TCreatePost, files: Express.Multer.File[] = []) {
        if (!data.content && !files.length) {
            throw new BadRequstExption("post must have a content or file!")
        }
        const tags = data.tags ? await this.validattags(user, data.tags) : []
        const attachments = await this.uploadAttachments(user, files)


        const postData: Partial<IPost> = {
            createdBy: user._id,
            attachments,
            tags
        }
        if (data.content != undefined) postData.content = data.content
        if (data.availability != undefined) postData.availability = data.availability
        if (data.allowComments != undefined) postData.allowComments = data.allowComments


        const post = await this.PostRepo.create(postData)
        return { data: { post } }

    }




    async listPage(user: Huser, { page, limit, userId }: listPostsData) {
        const filter: QueryFilter<IPost> = await this.visibilityFilter(user)
        if (userId) {
            filter.createdBy = new Types.ObjectId(userId)
        }
        const [posts, total] = await Promise.all([
            this.PostRepo.find(filter, {
                skip: (page - 1) * limit,
                limit,
                sort: { createdAt: -1 },
                populate: this.populate

            }),
            this.PostRepo.countDocuments(filter)
        ])
        return {
            data: {
                posts,
                pagination: {
                    page,
                    limit,
                    total,
                    pages: Math.ceil(total / limit)
                }
            }

        }
    }




    async getPosts(user: Huser) {
        const filter = await this.visibilityFilter(user)
        const posts = await this.PostRepo.find(filter, {
            sort: { createdAt: -1 }
        })
        return { data: { posts } }
    }


    async getPost(user: Huser, postId: string) {
        const post = await this.PostRepo.find(
            { _id: postId, ...await this.visibilityFilter(user) },
            { populate: this.populate }
        )

        if (!post) {
            throw new NotFoundExption("Not-Found-Thposts")
        }

        return { data: { post } }

    }

    async updatePost(user: Huser, postId: string, data: UpdatePost, file: Express.Multer.File[]) {
        if (!Object.keys(data) && !file.length) {
            throw new NotFoundExption("the content in failed")
        }

    }





}



export default new PostServes()