import { FastifyPluginAsync } from 'fastify';
import Digimon from '../../controllers/Digimons';
import verifyToken from '../../services/validToken';

const digimon = new Digimon();

const digimonRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/digimon', { preHandler: verifyToken }, digimon.index.bind(digimon));
  fastify.put('/digimon/', { preHandler: verifyToken }, digimon.update.bind(digimon));
  fastify.post('/digimon', { preHandler: verifyToken }, digimon.insert.bind(digimon));
  fastify.delete('/digimon', { preHandler: verifyToken }, digimon.delete.bind(digimon));

  fastify.get('/digimon/:id', { preHandler: verifyToken }, digimon.show.bind(digimon));
  fastify.get('/digimon/search/:name', { preHandler: verifyToken }, digimon.find.bind(digimon));
};

export default digimonRoutes;