"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userType = void 0;
const graphql_1 = require("graphql");
const user = [{
        name: "omar",
        age: 23
    }];
exports.userType = new graphql_1.GraphQLObjectType({
    name: "user",
    fields: {
        name: { type: graphql_1.GraphQLString },
        age: { type: graphql_1.GraphQLInt }
    }
});
//# sourceMappingURL=user.types.gql.js.map