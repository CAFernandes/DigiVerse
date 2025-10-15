"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Level_1 = __importDefault(require("../../controllers/Level"));
const validToken_1 = __importDefault(require("../../services/validToken"));
const level = new Level_1.default();
const levelRoutes = async (fastify) => {
    fastify.get('/level', { preHandler: validToken_1.default }, level.index.bind(level));
    fastify.post('/level', { preHandler: validToken_1.default }, level.insert.bind(level));
    fastify.put('/level', { preHandler: validToken_1.default }, level.upadte.bind(level));
    fastify.delete('/level', { preHandler: validToken_1.default }, level.delete.bind(level));
    fastify.get('/level/:leveling', { preHandler: validToken_1.default }, level.show.bind(level));
};
exports.default = levelRoutes;
