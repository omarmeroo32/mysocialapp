"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggelaReaction = void 0;
const toggelaReaction = (userid, reaction) => {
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
        }];
};
exports.toggelaReaction = toggelaReaction;
// export default toggelaReaction
//# sourceMappingURL=reaction.utils.js.map