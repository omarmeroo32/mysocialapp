"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparepasswrod = exports.hasingpassword = void 0;
const bcrypt_1 = require("bcrypt");
const hasingpassword = async (password) => {
    const genaratpasswrod = await (0, bcrypt_1.hash)(password, 10);
    return genaratpasswrod;
};
exports.hasingpassword = hasingpassword;
const comparepasswrod = async (password, hashedpassword) => {
    let genartedpassword = await (0, bcrypt_1.compare)(password, hashedpassword);
    return genartedpassword;
};
exports.comparepasswrod = comparepasswrod;
//# sourceMappingURL=hash.js.map