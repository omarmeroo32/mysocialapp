"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.clients = void 0;
const redis_1 = require("redis");
const chalk_1 = __importDefault(require("chalk"));
const config_js_1 = require("../config.js");
exports.clients = (0, redis_1.createClient)({
    username: config_js_1.username,
    password: config_js_1.passwerd,
    socket: {
        host: config_js_1.host,
        port: 16833
    }
});
exports.clients.on('error', (err) => console.log(chalk_1.default.red('Redis Client Error'), err));
exports.clients.on("connect", () => console.log(chalk_1.default.green("Redis Client Connected")));
async function asyncConnectRedis() {
    return await exports.clients.connect();
}
asyncConnectRedis();
//# sourceMappingURL=Redis.connect.js.map