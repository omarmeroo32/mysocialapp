import { isValidObjectId, Model, model, Mongoose, Schema, Types } from "mongoose";
import { IRequstFrind, RequstFrindEnum } from "../../model/usermodel/user.types";
import { BadRequstExption } from "../../utils/erorHandler";

const schema = new Schema<IRequstFrind>({
    to: {
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    from: {
        type: Types.ObjectId,
        ref: "user",
        required: true
    },
    status: {
        type: Number,
        required: true,
        default: RequstFrindEnum.panding
    }
}, {
    timestamps: true
})


schema.pre("save", async function () {
    if (this.isNew) {
        const requst = await FrindRequstModel.find({
            $or: [
                { to: this.to, from: this.from },
                { to: this.from, from: this.to }
            ],
            status: { $in: [RequstFrindEnum.accepted, RequstFrindEnum.panding] }
        })
        if (requst.length) { // يعني لو لقيت طلب صداقه جديد رايح للداتا بيز  وهوا اصلا مقبول او في الانتظار ارفض
            throw new BadRequstExption(" you are frind")
        }
    }
})


export const FrindRequstModel = model<IRequstFrind>("FrindRequst", schema)


