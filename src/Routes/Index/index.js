"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Index_1 = __importDefault(require("../../controllers/Index"));
const JWT_1 = __importDefault(require("../../models/JWT"));
const validToken_1 = __importDefault(require("../../services/validToken"));
const index = new Index_1.default();
const jwts = new JWT_1.default();
const indexRoutes = async (fastify) => {
    fastify.get('/', { preHandler: validToken_1.default }, index.index.bind(index));
    fastify.get('/token', jwts.index.bind(jwts));
};
exports.default = indexRoutes;
