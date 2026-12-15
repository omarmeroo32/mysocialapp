"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tryconnection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const config_js_1 = require("../config.js");
const erorHandler_js_1 = require("../utils/erorHandler.js");
const chalk_1 = __importDefault(require("chalk"));
const tryconnection = async () => {
    if (!config_js_1.mongo) {
        throw new erorHandler_js_1.NotFoundExption();
    }
    try {
        await mongoose_1.default.connect(config_js_1.mongo);
        console.log(chalk_1.default.green("connected mongos"));
    }
    catch (err) {
        throw new erorHandler_js_1.BadRequstExption();
    }
};
exports.tryconnection = tryconnection;
//# sourceMappingURL=Mongoose.conected.js.map