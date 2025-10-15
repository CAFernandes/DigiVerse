"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Digimons_1 = __importDefault(require("../../controllers/Digimons"));
const validToken_1 = __importDefault(require("../../services/validToken"));
const digimonSchemas_1 = require("../../validations/digimonSchemas");
const digimon = new Digimons_1.default();
// Pre-handler para validação com Zod
const validateCreateDigimon = async (request, reply) => {
    try {
        const validated = digimonSchemas_1.createDigimonSchema.parse(request);
        Object.assign(request, validated);
    }
    catch (error) {
        throw error;
    }
};
const validateUpdateDigimon = async (request, reply) => {
    try {
        const validated = digimonSchemas_1.updateDigimonSchema.parse(request);
        Object.assign(request, validated);
    }
    catch (error) {
        throw error;
    }
};
const validateDeleteDigimon = async (request, reply) => {
    try {
        const validated = digimonSchemas_1.deleteDigimonSchema.parse(request);
        Object.assign(request, validated);
    }
    catch (error) {
        throw error;
    }
};
const validateIdParam = async (request, reply) => {
    try {
        const validated = digimonSchemas_1.idParamSchema.parse(request);
        Object.assign(request, validated);
    }
    catch (error) {
        throw error;
    }
};
const validateNameParam = async (request, reply) => {
    try {
        const validated = digimonSchemas_1.nameParamSchema.parse(request);
        Object.assign(request, validated);
    }
    catch (error) {
        throw error;
    }
};
const digimonRoutes = async (fastify) => {
    // GET /digimon - Listar todos os Digimons
    fastify.get('/digimon', { preHandler: validToken_1.default }, digimon.index.bind(digimon));
    // POST /digimon - Criar novo Digimon
    fastify.post('/digimon', {
        preHandler: [validToken_1.default, validateCreateDigimon]
    }, digimon.insert.bind(digimon));
    // PUT /digimon - Atualizar Digimon
    fastify.put('/digimon/', {
        preHandler: [validToken_1.default, validateUpdateDigimon]
    }, digimon.update.bind(digimon));
    // DELETE /digimon - Deletar Digimon
    fastify.delete('/digimon', {
        preHandler: [validToken_1.default, validateDeleteDigimon]
    }, digimon.delete.bind(digimon));
    // GET /digimon/:id - Buscar Digimon por ID
    fastify.get('/digimon/:id', {
        preHandler: [validToken_1.default, validateIdParam]
    }, digimon.show.bind(digimon));
    // GET /digimon/search/:name - Buscar Digimon por nome
    fastify.get('/digimon/search/:name', {
        preHandler: [validToken_1.default, validateNameParam]
    }, digimon.find.bind(digimon));
};
exports.default = digimonRoutes;
