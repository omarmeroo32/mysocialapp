"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrindRequstModel = void 0;
const mongoose_1 = require("mongoose");
const user_types_1 = require("../../model/usermodel/user.types");
const erorHandler_1 = require("../../utils/erorHandler");
const schema = new mongoose_1.Schema({
    to: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true
    },
    from: {
        type: mongoose_1.Types.ObjectId,
        ref: "user",
        required: true
    },
    status: {
        type: Number,
        required: true,
        default: user_types_1.RequstFrindEnum.panding
    }
}, {
    timestamps: true
});
schema.pre("save", async function () {
    if (this.isNew) {
        const requst = await exports.FrindRequstModel.find({
            $or: [
                { to: this.to, from: this.from },
                { to: this.from, from: this.to }
            ],
            status: { $in: [user_types_1.RequstFrindEnum.accepted, user_types_1.RequstFrindEnum.panding] }
        });
        if (requst.length) { // يعني لو لقيت طلب صداقه جديد رايح للداتا بيز  وهوا اصلا مقبول او في الانتظار ارفض
            throw new erorHandler_1.BadRequstExption(" you are frind");
        }
    }
});
exports.FrindRequstModel = (0, mongoose_1.model)("FrindRequst", schema);
//# sourceMappingURL=Frind.Requst.js.map