import express, { type ErrorRequestHandler, type NextFunction, type Request, type Response } from "express"
import { port } from "./config.js"
import chalk from "chalk";
import type { IError } from "./utils/erorHandler.js";
import { tryconnection } from "./Db/Mongoose.conected.js";
import { userModel } from "./Db/model/user.js";
import { clients } from "./Db/Redis.connect.js";
import { router, routes } from "./model/usermodel/user.controler";
import { PostRouter, Postroutes } from "./model/PostModel/Post.controller.js";
import { GraphQLInt, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { createHandler } from 'graphql-http/lib/use/express'
import { name } from "nodemailer/lib/package-info.js";
import { Server } from "socket.io";
import { schema } from "./Graph.Ql/Schema.Gql.js";
const app = express()

app.use((req, res, next) => {
    console.log("request:", req.method, req.url)
    next()
})

app.use(express.json())
app.use(routes.base, router)
app.use(Postroutes.base, PostRouter)




tryconnection()
//  client





app.all("/graphql", createHandler({
    schema
}))



const errHandler: ErrorRequestHandler = (err: IError, req: Request, res: Response, next: NextFunction) => {
    res.status(500).json({
        massage: err.message,
        statusCode: err.statusCode
    })
}
app.use(errHandler)

app.listen(port, () => {
    console.log(chalk.green(`im listen in ${port}`,))
})

// const httpServer = app.listen(port, () => {
//     console.log(chalk.green(`im listen in ${port}`,))
// })
// const io = new Server(httpServer)

// io.on("connection", (socket) => {
//     console.log("new connection")
//     console.log({ id: socket.id })
// })