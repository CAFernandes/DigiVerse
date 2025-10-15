import { FastifyPluginAsync } from 'fastify';
import Digimon from '../../controllers/Digimons';
import verifyToken from '../../services/validToken';
import {
  createDigimonSchema,
  updateDigimonSchema,
  deleteDigimonSchema,
  idParamSchema,
  nameParamSchema
} from '../../validations/digimonSchemas';

const digimon = new Digimon();

// Pre-handler para validação com Zod
const validateCreateDigimon = async (request: any, reply: any) => {
  try {
    const validated = createDigimonSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateUpdateDigimon = async (request: any, reply: any) => {
  try {
    const validated = updateDigimonSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateDeleteDigimon = async (request: any, reply: any) => {
  try {
    const validated = deleteDigimonSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateIdParam = async (request: any, reply: any) => {
  try {
    const validated = idParamSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateNameParam = async (request: any, reply: any) => {
  try {
    const validated = nameParamSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const digimonRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /digimon - Listar todos os Digimons
  fastify.get('/digimon', { preHandler: verifyToken }, digimon.index.bind(digimon));

  // POST /digimon - Criar novo Digimon
  fastify.post('/digimon', {
    preHandler: [verifyToken, validateCreateDigimon]
  }, digimon.insert.bind(digimon));

  // PUT /digimon - Atualizar Digimon
  fastify.put('/digimon/', {
    preHandler: [verifyToken, validateUpdateDigimon]
  }, digimon.update.bind(digimon));

  // DELETE /digimon - Deletar Digimon
  fastify.delete('/digimon', {
    preHandler: [verifyToken, validateDeleteDigimon]
  }, digimon.delete.bind(digimon));

  // GET /digimon/:id - Buscar Digimon por ID
  fastify.get('/digimon/:id', {
    preHandler: [verifyToken, validateIdParam]
  }, digimon.show.bind(digimon));

  // GET /digimon/search/:name - Buscar Digimon por nome
  fastify.get('/digimon/search/:name', {
    preHandler: [verifyToken, validateNameParam]
  }, digimon.find.bind(digimon));
};

export default digimonRoutes;