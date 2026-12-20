import { GraphQLObjectType, GraphQLSchema } from "graphql"
import userGql, { UserQL } from "../model/usermodel/GraghQl/user.gql"




export const schema = new GraphQLSchema({
    query: new GraphQLObjectType({
        name: "hello",
        fields: userGql.querys

    }), mutation: new GraphQLObjectType({
        name: "mutations",
        fields: userGql.mutations
    })
})

