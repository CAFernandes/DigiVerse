import { FastifyPluginAsync } from 'fastify';
import AuthController from '../../controllers/Auth';
import { refreshTokenSchema, logoutAllSchema } from '../../validations/authSchemas';

const authController = new AuthController();

// Pre-handlers para validação com Zod
const validateRefreshToken = async (request: any, reply: any) => {
  try {
    const validated = refreshTokenSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateLogoutAll = async (request: any, reply: any) => {
  try {
    const validated = logoutAllSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const authRoutes: FastifyPluginAsync = async (fastify) => {
  // POST /auth/login - Generate access and refresh tokens
  fastify.post(
    '/auth/login',
    {
      schema: {
        description: 'Gerar tokens de acesso e refresh (login)',
        tags: ['Autenticação'],
        summary: 'Login e geração de tokens',
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Login realizado com sucesso' },
              data: {
                type: 'object',
                properties: {
                  accessToken: { type: 'string', description: 'Token JWT de acesso (15 minutos)' },
                  refreshToken: { type: 'string', description: 'Refresh token (7 dias)' },
                  expiresIn: { type: 'string', example: '15m' },
                  refreshExpiresIn: { type: 'string', example: '7d' }
                }
              }
            }
          },
          500: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Erro ao realizar login' },
              code: { type: 'string', example: 'INTERNAL_ERROR' }
            }
          }
        }
      }
    },
    authController.login.bind(authController)
  );

  // POST /auth/refresh - Refresh access token
  fastify.post(
    '/auth/refresh',
    {
      preHandler: validateRefreshToken,
      schema: {
        description: 'Renovar token de acesso usando refresh token',
        tags: ['Autenticação'],
        summary: 'Renovar token de acesso',
        body: {
          type: 'object',
          properties: {
            refreshToken: { type: 'string', description: 'Refresh token recebido no login' }
          },
          required: ['refreshToken']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Token renovado com sucesso' },
              data: {
                type: 'object',
                properties: {
                  accessToken: { type: 'string', description: 'Novo token JWT de acesso' },
                  refreshToken: { type: 'string', description: 'Novo refresh token' },
                  expiresIn: { type: 'string', example: '15m' },
                  refreshExpiresIn: { type: 'string', example: '7d' }
                }
              }
            }
          },
          400: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Refresh token não fornecido' },
              code: { type: 'string', example: 'MISSING_REFRESH_TOKEN' }
            }
          },
          401: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Refresh token inválido ou expirado' },
              code: { type: 'string', example: 'INVALID_REFRESH_TOKEN' }
            }
          }
        }
      }
    },
    authController.refresh.bind(authController)
  );

  // POST /auth/logout - Revoke refresh token
  fastify.post(
    '/auth/logout',
    {
      preHandler: validateRefreshToken,
      schema: {
        description: 'Fazer logout revogando o refresh token',
        tags: ['Autenticação'],
        summary: 'Logout (revogar token)',
        body: {
          type: 'object',
          properties: {
            refreshToken: { type: 'string', description: 'Refresh token a ser revogado' }
          },
          required: ['refreshToken']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Logout realizado com sucesso' }
            }
          },
          400: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'Refresh token não fornecido' },
              code: { type: 'string', example: 'MISSING_REFRESH_TOKEN' }
            }
          }
        }
      }
    },
    authController.logout.bind(authController)
  );

  // POST /auth/logout-all - Revoke all refresh tokens for a user
  fastify.post(
    '/auth/logout-all',
    {
      preHandler: validateLogoutAll,
      schema: {
        description: 'Fazer logout em todos os dispositivos (revogar todos os tokens do usuário)',
        tags: ['Autenticação'],
        summary: 'Logout em todos os dispositivos',
        body: {
          type: 'object',
          properties: {
            userId: { type: 'string', description: 'ID do usuário' }
          },
          required: ['userId']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: 'Logout realizado em 3 dispositivo(s)' },
              data: {
                type: 'object',
                properties: {
                  revokedTokens: { type: 'number', example: 3 }
                }
              }
            }
          },
          400: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: false },
              message: { type: 'string', example: 'User ID não fornecido' },
              code: { type: 'string', example: 'MISSING_USER_ID' }
            }
          }
        }
      }
    },
    authController.logoutAll.bind(authController)
  );
};

export default authRoutes;
