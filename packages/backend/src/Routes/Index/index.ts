import { FastifyPluginAsync } from 'fastify';
import Index from '../../controllers/Index';
import JWTs from '../../models/JWT';
import verifyToken from '../../services/validToken';

const index = new Index();
const jwts = new JWTs();

const indexRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    '/',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Endpoint raiz da API - retorna informações básicas',
        tags: ['Info'],
        summary: 'Informações da API',
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'API Digimon funcionando!' },
              version: { type: 'string', example: '1.0.0' },
              endpoints: {
                type: 'object',
                properties: {
                  digimons: { type: 'string', example: '/digimon' },
                  token: { type: 'string', example: '/token' },
                  docs: { type: 'string', example: '/docs' }
                }
              }
            }
          }
        }
      }
    },
    index.index.bind(index)
  );

  fastify.get(
    '/token',
    {
      schema: {
        description: 'Gerar token JWT para autenticação',
        tags: ['Auth'],
        summary: 'Gerar Token JWT',
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Token gerado com sucesso' },
              token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' }
            }
          }
        }
      }
    },
    jwts.index.bind(jwts)
  );
};

export default indexRoutes;
