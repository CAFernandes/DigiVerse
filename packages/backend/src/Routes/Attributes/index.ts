import { FastifyPluginAsync } from 'fastify';
import AttributesController from '../../controllers/Attributes';
import verifyToken from '../../services/validToken';

const attributesController = new AttributesController();

const attributesRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /attributes - List all attributes
  fastify.get(
    '/attributes',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Listar todos os atributos de Digimon (Fire, Water, Plant, etc)',
        tags: ['Attributes'],
        summary: 'Listar atributos',
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Attributes encontrados' },
              total: { type: 'number', example: 10 },
              attributes: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'number', example: 1 },
                    name: { type: 'string', example: 'Fire' },
                    digimonCount: { type: 'number', example: 45 }
                  }
                }
              }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Attributes não encontrados' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    attributesController.index.bind(attributesController)
  );

  // GET /attributes/:id - Get attribute by ID with Digimons
  fastify.get(
    '/attributes/:id',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Buscar atributo específico por ID com lista de Digimons',
        tags: ['Attributes'],
        summary: 'Buscar atributo por ID',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID do atributo' }
          },
          required: ['id']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Attribute encontrado' },
              attribute: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 1 },
                  name: { type: 'string', example: 'Fire' },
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
              message: { type: 'string', example: 'Attribute não encontrado' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    attributesController.show.bind(attributesController)
  );
};

export default attributesRoutes;
