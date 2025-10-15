import { FastifyPluginAsync } from 'fastify';
import RefreshTokenService from '../services/refreshToken';
import { PrismaClient } from '@prisma/client';

declare module 'fastify' {
  interface FastifyInstance {
    refreshTokenService: RefreshTokenService;
  }
}

const refreshTokenPlugin: FastifyPluginAsync = async (fastify) => {
  // Initialize Prisma client (assuming it's already available)
  const prisma = new PrismaClient();

  // Create refresh token service
  const refreshTokenService = new RefreshTokenService(prisma);

  // Add to Fastify instance
  fastify.decorate('refreshTokenService', refreshTokenService);

  // Cleanup expired tokens every hour
  const cleanupInterval = setInterval(
    async () => {
      try {
        const deletedCount = await refreshTokenService.cleanupExpiredTokens();
        if (deletedCount > 0) {
          fastify.log.info(`🧹 Cleaned up ${deletedCount} expired refresh tokens`);
        }
      } catch (error) {
        fastify.log.error('Error during token cleanup');
      }
    },
    60 * 60 * 1000
  ); // Every hour

  // Cleanup interval on close
  fastify.addHook('onClose', () => {
    clearInterval(cleanupInterval);
    prisma.$disconnect();
  });

  fastify.log.info('🔄 Refresh Token service initialized');
};

export default refreshTokenPlugin;
