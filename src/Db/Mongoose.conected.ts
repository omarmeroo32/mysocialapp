import mongoose, { Mongoose } from "mongoose";
import { mongo } from "../config.js";
import { AppError, BadRequstExption, NotFoundExption } from "../utils/erorHandler.js";
import chalk from "chalk";


export const tryconnection = async () => {
    if (!mongo) {
        throw new NotFoundExption()
    }
    try {
        await mongoose.connect(mongo)
        console.log(chalk.green("connected mongos"))
    } catch (err) {
        throw new BadRequstExption()
    }
}