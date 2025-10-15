"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Digimons_1 = __importDefault(require("../../controllers/Digimons"));
const validToken_1 = __importDefault(require("../../services/validToken"));
const digimon = new Digimons_1.default();
const digimonRoutes = async (fastify) => {
    fastify.get('/digimon', { preHandler: validToken_1.default }, digimon.index.bind(digimon));
    fastify.put('/digimon/', { preHandler: validToken_1.default }, digimon.update.bind(digimon));
    fastify.post('/digimon', { preHandler: validToken_1.default }, digimon.insert.bind(digimon));
    fastify.delete('/digimon', { preHandler: validToken_1.default }, digimon.delete.bind(digimon));
    fastify.get('/digimon/:id', { preHandler: validToken_1.default }, digimon.show.bind(digimon));
    fastify.get('/digimon/search/:name', { preHandler: validToken_1.default }, digimon.find.bind(digimon));
};
exports.default = digimonRoutes;
