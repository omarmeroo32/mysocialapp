"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.massageModel = void 0;
const mongoose_1 = require("mongoose");
const massageSchema = new mongoose_1.Schema({
    contet: {
        type: String,
        require: true,
        max: 160
    },
    receiverId: {
        type: Object
    },
    isRead: {
        type: Date,
        // default: 
    }
}, {
    timestamps: true
});
exports.massageModel = (0, mongoose_1.model)("Massage", massageSchema);
//# sourceMappingURL=massage.js.map