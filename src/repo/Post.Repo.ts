import { PostModel } from "../Db/model/Post";
import { IPost } from "../model/PostModel/Post.Types";
import { BseRepo } from "./base.repo";



export class PostRepo extends BseRepo<IPost> {
    constructor() {
        super(PostModel)
    }
}