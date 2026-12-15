import { Model, QueryFilter, QueryOptions } from "mongoose";




export class BseRepo<T> {
    constructor(protected readonly model: Model<T>) {
    }
    async find(filter: QueryFilter<T>, options?: QueryOptions<T>) {
        const res = await this.model.find(filter, "", options)
        return res
    }
    async findOne(filter: QueryFilter<T>) {
        return await this.model.findOne(filter)

    }
    async create(data: Partial<T>) {
        return await this.model.create(data)
    }

    async countDocuments(filter: QueryFilter<T>) {
        return await this.model.countDocuments(filter)
    }
}