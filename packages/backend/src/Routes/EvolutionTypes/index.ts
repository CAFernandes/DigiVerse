import { FastifyPluginAsync } from 'fastify';
import EvolutionTypesController from '../../controllers/EvolutionTypes';
import verifyToken from '../../services/validToken';

const evolutionTypesController = new EvolutionTypesController();

const evolutionTypesRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /evolution-types - List all evolution types
  fastify.get(
    '/evolution-types',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Listar todos os tipos de evolução (Normal, DNA, Armor, etc)',
        tags: ['Evolution Types'],
        summary: 'Listar tipos de evolução',
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Evolution types encontrados' },
              total: { type: 'number', example: 5 },
              evolutionTypes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'number', example: 1 },
                    name: { type: 'string', example: 'Normal' },
                    description: { type: 'string', example: 'Evolução padrão' },
                    evolutionCount: { type: 'number', example: 122 }
                  }
                }
              }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Evolution types não encontrados' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    evolutionTypesController.index.bind(evolutionTypesController)
  );

  // GET /evolution-types/:id - Get evolution type by ID
  fastify.get(
    '/evolution-types/:id',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Buscar tipo de evolução específico por ID',
        tags: ['Evolution Types'],
        summary: 'Buscar tipo de evolução por ID',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID do tipo de evolução' }
          },
          required: ['id']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Evolution type encontrado' },
              evolutionType: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 1 },
                  name: { type: 'string', example: 'Normal' },
                  description: { type: 'string', example: 'Evolução padrão' },
                  evolutionCount: { type: 'number', example: 122 }
                }
              }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Evolution type não encontrado' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    evolutionTypesController.show.bind(evolutionTypesController)
  );
};

export default evolutionTypesRoutes;
