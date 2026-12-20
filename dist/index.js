"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_js_1 = require("./config.js");
const chalk_1 = __importDefault(require("chalk"));
const Mongoose_conected_js_1 = require("./Db/Mongoose.conected.js");
const user_controler_1 = require("./model/usermodel/user.controler");
const Post_controller_js_1 = require("./model/PostModel/Post.controller.js");
const express_2 = require("graphql-http/lib/use/express");
const Schema_Gql_js_1 = require("./Graph.Ql/Schema.Gql.js");
const app = (0, express_1.default)();
app.use((req, res, next) => {
    console.log("request:", req.method, req.url);
    next();
});
app.use(express_1.default.json());
app.use(user_controler_1.routes.base, user_controler_1.router);
app.use(Post_controller_js_1.Postroutes.base, Post_controller_js_1.PostRouter);
(0, Mongoose_conected_js_1.tryconnection)();
//  client
app.all("/graphql", (0, express_2.createHandler)({
    schema: Schema_Gql_js_1.schema
}));
const errHandler = (err, req, res, next) => {
    res.status(500).json({
        massage: err.message,
        statusCode: err.statusCode
    });
};
app.use(errHandler);
app.listen(config_js_1.port, () => {
    console.log(chalk_1.default.green(`im listen in ${config_js_1.port}`));
});
// const httpServer = app.listen(port, () => {
//     console.log(chalk.green(`im listen in ${port}`,))
// })
// const io = new Server(httpServer)
// io.on("connection", (socket) => {
//     console.log("new connection")
//     console.log({ id: socket.id })
// })
//# sourceMappingURL=index.js.map