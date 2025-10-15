import { FastifyPluginAsync } from 'fastify';
import Level from '../../controllers/Level';
import verifyToken from '../../services/validToken';

const level = new Level();

const levelRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/level', {
    preHandler: verifyToken,
    schema: {
      description: 'Listar todos os níveis de Digimon',
      tags: ['Levels'],
      summary: 'Listar Níveis',
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Níveis encontrados' },
            levels: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 1 },
                  title: { type: 'string', example: 'Rookie' }
                }
              }
            }
          }
        }
      }
    }
  }, level.index.bind(level));

  fastify.post('/level', {
    preHandler: verifyToken,
    schema: {
      description: 'Criar um novo nível',
      tags: ['Levels'],
      summary: 'Criar Nível',
      body: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Nome do nível' }
        },
        required: ['title']
      }
    }
  }, level.insert.bind(level));

  fastify.put('/level', {
    preHandler: verifyToken,
    schema: {
      description: 'Atualizar um nível existente',
      tags: ['Levels'],
      summary: 'Atualizar Nível',
      body: {
        type: 'object',
        properties: {
          id: { type: 'number', description: 'ID do nível' },
          title: { type: 'string', description: 'Novo nome do nível' }
        },
        required: ['id', 'title']
      }
    }
  }, level.upadte.bind(level));

  fastify.delete('/level', {
    preHandler: verifyToken,
    schema: {
      description: 'Deletar um nível',
      tags: ['Levels'],
      summary: 'Deletar Nível',
      body: {
        type: 'object',
        properties: {
          id: { type: 'number', description: 'ID do nível a ser deletado' }
        },
        required: ['id']
      }
    }
  }, level.delete.bind(level));

  fastify.get('/level/:leveling', {
    preHandler: verifyToken,
    schema: {
      description: 'Buscar nível por título',
      tags: ['Levels'],
      summary: 'Buscar Nível por Título',
      params: {
        type: 'object',
        properties: {
          leveling: { type: 'string', description: 'Título do nível' }
        },
        required: ['leveling']
      }
    }
  }, level.show.bind(level));
};

export default levelRoutes;

