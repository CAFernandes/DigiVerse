import { FastifyPluginAsync } from 'fastify';
import Level from '../../controllers/Level';
import verifyToken from '../../services/validToken';

const levelController = new Level();

const levelRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /levels - List all levels with Digimon count
  fastify.get(
    '/levels',
    {
      // preHandler: verifyToken, // Temporariamente desabilitado para testes
      schema: {
        description:
          'Listar todos os níveis de Digimon (Fresh, In-Training, Rookie, Champion, Ultimate, Mega, etc)',
        tags: ['Levels'],
        summary: 'Listar Níveis',
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Levels encontrados' },
              total: { type: 'number', example: 8 },
              levels: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'number', example: 1 },
                    title: { type: 'string', example: 'Rookie' },
                    digimonCount: { type: 'number', example: 89 }
                  }
                }
              }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Levels não encontrados' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    levelController.index.bind(levelController)
  );

  // GET /levels/:id - Get level by ID
  fastify.get(
    '/levels/:id',
    {
      // preHandler: verifyToken, // Temporariamente desabilitado para testes
      schema: {
        description: 'Buscar nível específico por ID',
        tags: ['Levels'],
        summary: 'Buscar Nível por ID',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID do nível' }
          },
          required: ['id']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Level encontrado' },
              level: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 3 },
                  title: { type: 'string', example: 'Rookie' },
                  digimonCount: { type: 'number', example: 89 }
                }
              }
            }
          },
          400: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'ID deve ser um número válido' },
              code: { type: 'string', example: 'INVALID_INPUT' }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Level não encontrado' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    levelController.show.bind(levelController)
  );

  // GET /levels/:id/digimons - Get all Digimons for a specific level
  fastify.get(
    '/levels/:id/digimons',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Listar todos os Digimons de um nível específico',
        tags: ['Levels'],
        summary: 'Listar Digimons por Nível',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID do nível' }
          },
          required: ['id']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: '89 Digimon(s) encontrado(s)' },
              total: { type: 'number', example: 89 },
              digimons: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'number', example: 2 },
                    name: { type: 'string', example: 'Agumon' },
                    level: { type: 'string', example: 'Rookie' },
                    image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' }
                  }
                }
              }
            }
          },
          400: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'ID deve ser um número válido' },
              code: { type: 'string', example: 'INVALID_INPUT' }
            }
          },
          404: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Level não encontrado' },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    levelController.getDigimonsByLevel.bind(levelController)
  );

  // POST /levels - Create new level (admin only)
  fastify.post(
    '/levels',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Criar um novo nível (apenas admin)',
        tags: ['Levels'],
        summary: 'Criar Nível',
        body: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Nome do nível' }
          },
          required: ['title']
        },
        response: {
          201: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Level criado com sucesso' }
            }
          }
        }
      }
    },
    levelController.insert.bind(levelController)
  );

  // PUT /levels - Update level (admin only)
  fastify.put(
    '/levels',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Atualizar um nível existente (apenas admin)',
        tags: ['Levels'],
        summary: 'Atualizar Nível',
        body: {
          type: 'object',
          properties: {
            id: { type: 'number', description: 'ID do nível' },
            title: { type: 'string', description: 'Novo nome do nível' }
          },
          required: ['id', 'title']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Level atualizado com sucesso' }
            }
          }
        }
      }
    },
    levelController.update.bind(levelController)
  );

  // DELETE /levels - Delete level (admin only)
  fastify.delete(
    '/levels',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Deletar um nível (apenas admin)',
        tags: ['Levels'],
        summary: 'Deletar Nível',
        body: {
          type: 'object',
          properties: {
            id: { type: 'number', description: 'ID do nível a ser deletado' }
          },
          required: ['id']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Level deletado com sucesso' }
            }
          }
        }
      }
    },
    levelController.delete.bind(levelController)
  );
};

export default levelRoutes;
