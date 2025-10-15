"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSchema = validateSchema;
const zod_1 = require("zod");
const errorHandler_1 = require("../errors/errorHandler");
// Plugin para validação com Zod
const validationPlugin = async (fastify) => {
    // Hook para tratamento de erros de validação
    fastify.setErrorHandler((error, request, reply) => {
        return (0, errorHandler_1.handleError)(error, reply);
    });
};
// Função helper para validar schemas
function validateSchema(schema) {
    return async (request, reply) => {
        try {
            const validatedData = schema.parse(request);
            // Substitui os dados originais pelos validados
            Object.assign(request, validatedData);
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                throw error;
            }
            throw error;
        }
    };
}
exports.default = validationPlugin;
