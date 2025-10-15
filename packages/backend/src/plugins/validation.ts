import { FastifyPluginAsync } from 'fastify';
import { ZodError } from 'zod';
import { handleError } from '../errors/errorHandler';

// Plugin para validação com Zod
const validationPlugin: FastifyPluginAsync = async (fastify) => {
  // Hook para tratamento de erros de validação
  fastify.setErrorHandler((error, request, reply) => {
    return handleError(error, reply);
  });
};

// Função helper para validar schemas
export function validateSchema(schema: any) {
  return async (request: any, reply: any) => {
    try {
      const validatedData = schema.parse(request);
      // Substitui os dados originais pelos validados
      Object.assign(request, validatedData);
    } catch (error) {
      if (error instanceof ZodError) {
        throw error;
      }
      throw error;
    }
  };
}

export default validationPlugin;
