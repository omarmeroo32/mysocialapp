import { commentModel } from "../Db/model/Comment";
import { IComment } from "../model/CommentModel/Comments.Types";
import { BseRepo } from "./base.repo";






export class CommentRepo extends BseRepo<IComment> {
    constructor() {
        super(commentModel)
    }
}