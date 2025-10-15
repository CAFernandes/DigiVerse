"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class JWTs {
    async index(req, res) {
        const user = Math.random().toString();
        const payload = { user: user, iat: Math.floor(Date.now() / 1000) };
        const token = jsonwebtoken_1.default.sign(payload, user, { algorithm: 'HS256', expiresIn: '1h' });
        return res.send({ token });
    }
}
exports.default = JWTs;
