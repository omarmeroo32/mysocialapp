import { PipelineStage, Types } from "mongoose"
import { ReactionEnum } from "../model/PostModel/Post.Types"
import { input } from "zod"




export const toggelaReaction = (userid: Types.ObjectId, reaction: ReactionEnum): PipelineStage.Set[] => {
    return [{
        $set: {
            reactions: {
                $let: {
                    vars: { reactions: { $ifNull: ["$reactions", []] } },
                    in: {
                        $cond: [
                            { $not: [{ $in: [userid, "$$reactions.userid"] }] },
                            { $concatArrays: ["$$reactions", [{ userid, type: reaction }]] },

                            {
                                $filter: {
                                    input: {
                                        $map: {
                                            input: "$$reactions",
                                            in: {
                                                $cond: [
                                                    { $ne: ["$$this.userid", userid] },
                                                    "$$this",
                                                    {
                                                        $cond: [
                                                            { $eq: ["$$this.type", reaction] },
                                                            null,
                                                            { userid: "$$this.userid", type: reaction }
                                                        ]
                                                    }
                                                ]
                                            }
                                        }
                                    }
                                },
                                cond: { $ne: ["$$this", null] }
                            }
                        ]
                    }
                }
            }
        }
    }]
}

// export default toggelaReaction