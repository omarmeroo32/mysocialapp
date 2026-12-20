"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const user_gql_1 = __importDefault(require("../model/usermodel/GraghQl/user.gql"));
exports.schema = new graphql_1.GraphQLSchema({
    query: new graphql_1.GraphQLObjectType({
        name: "hello",
        fields: user_gql_1.default.querys
    }), mutation: new graphql_1.GraphQLObjectType({
        name: "mutations",
        fields: user_gql_1.default.mutations
    })
});
//# sourceMappingURL=Schema.Gql.js.map