import { FastifyPluginAsync } from 'fastify';
import Index from '../../controllers/Index';
import JWTs from '../../models/JWT';
import verifyToken from '../../services/validToken';

const index = new Index();
const jwts = new JWTs();

const indexRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', { preHandler: verifyToken }, index.index.bind(index));
  fastify.get('/token', jwts.index.bind(jwts));
};

export default indexRoutes;

