"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = verifyToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
async function verifyToken(req, res) {
    const bearerHeader = req.headers['authorization'];
    if (bearerHeader !== undefined) {
        const token = bearerHeader.replace(/(\w+\s)/, '');
        const decode = jsonwebtoken_1.default.decode(token);
        let key = '';
        if (typeof decode === 'object' && decode !== null) {
            const now = Math.floor(Date.now() / 1000);
            const iat = decode.iat || 0;
            const exp = Math.floor(iat) + (1440 * 120);
            if (now > exp) {
                return res.status(401).send({ status: false, message: 'Token expired' });
            }
            key = decode.user;
        }
        else {
            key = 'invalid';
        }
        jsonwebtoken_1.default.verify(token, key, { algorithms: ['HS256'] }, (err) => {
            if (err) {
                return res.status(401).send({ status: false, message: err.message });
            }
            else {
                // Continue to next handler
            }
        });
    }
    else {
        return res.status(403).send({ status: false, message: 'Invalid token access' });
    }
}
