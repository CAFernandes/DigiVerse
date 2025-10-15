import { FastifyPluginAsync } from 'fastify';
import Level from '../../controllers/Level';
import verifyToken from '../../services/validToken';

const level = new Level();

const levelRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/level', { preHandler: verifyToken }, level.index.bind(level));
  fastify.post('/level', { preHandler: verifyToken }, level.insert.bind(level));
  fastify.put('/level', { preHandler: verifyToken }, level.upadte.bind(level));
  fastify.delete('/level', { preHandler: verifyToken }, level.delete.bind(level));

  fastify.get('/level/:leveling', { preHandler: verifyToken }, level.show.bind(level));
};

export default levelRoutes;

