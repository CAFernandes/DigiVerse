import fp from 'fastify-plugin';
import { FastifyPluginCallback } from 'fastify';
import cacheService from '../services/cache';

declare module 'fastify' {
  interface FastifyRequest {
    cache: typeof cacheService;
  }
}

const cachePlugin: FastifyPluginCallback = (fastify, opts, done) => {
  // Inicializa o cache service se necessário
  cacheService
    .isEnabled()
    .then((enabled) => {
      if (enabled) {
        fastify.log.info('🚀 Cache Redis habilitado');
      } else {
        fastify.log.info('⚠️  Cache Redis desabilitado (REDIS_URL não configurado)');
      }
    })
    .catch((err) => {
      fastify.log.warn('Erro ao verificar status do cache:', err.message);
    });

  // Adiciona o serviço de cache à instância do Fastify
  fastify.decorate('cache', cacheService);

  // Adiciona o cache ao request object usando onRequest (runs before preHandler)
  fastify.addHook('onRequest', (request, reply, done) => {
    request.cache = cacheService;
    done();
  });

  done();
};

// Export with fastify-plugin to skip encapsulation
export default fp(cachePlugin, { name: 'cache-plugin' });
