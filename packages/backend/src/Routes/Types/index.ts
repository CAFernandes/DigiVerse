import { FastifyPluginAsync } from 'fastify';
import TypesController from '../../controllers/Types';
import verifyToken from '../../services/validToken';

const typesController = new TypesController();

const typesRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /types - List all types
  fastify.get(
    '/types',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Listar todos os tipos de Digimon (Vaccine, Virus, Data, Free)',
        tags: ['Types'],
        summary: 'Listar tipos',
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Types encontrados' },
              total: { type: 'number', example: 4 },
              types: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'number', example: 1 },
                    name: { type: 'string', example: 'Vaccine' },
                    digimonCount: { type: 'number', example: 82 }
                  }
                }
              }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Types não encontrados' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    typesController.index.bind(typesController)
  );

  // GET /types/:id - Get type by ID with Digimons
  fastify.get(
    '/types/:id',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Buscar tipo específico por ID com lista de Digimons',
        tags: ['Types'],
        summary: 'Buscar tipo por ID',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID do tipo' }
          },
          required: ['id']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Type encontrado' },
              type: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 1 },
                  name: { type: 'string', example: 'Vaccine' },
                  digimons: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'number', example: 1 },
                        name: { type: 'string', example: 'Agumon' },
                        level: { type: 'string', example: 'Rookie' }
                      }
                    }
                  }
                }
              }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Type não encontrado' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    typesController.show.bind(typesController)
  );
};

export default typesRoutes;
