import { FastifyRequest, FastifyReply } from 'fastify';
import EvolutionTypePrisma from '../models/EvolutionTypePrisma';
import { NotFoundError } from '../errors/AppError';

const evolutionTypeModel = new EvolutionTypePrisma();

class EvolutionTypesController {
  /**
   * GET /evolution-types - List all evolution types
   */
  async index(req: FastifyRequest, res: FastifyReply) {
    const cacheKey = req.cache.generateKey('evolution-types', 'all');

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const evolutionTypes = await evolutionTypeModel.getAllEvolutionTypes();

    if (evolutionTypes.length === 0) {
      throw new NotFoundError('Evolution Types');
    }

    const result = {
      status: true,
      message: 'Evolution types encontrados',
      total: evolutionTypes.length,
      evolutionTypes: evolutionTypes.map((et) => ({
        id: et.id,
        name: et.name,
        description: et.description,
        evolutionCount: et._count.digievolutions
      }))
    };

    // Cache for 15 minutes
    await req.cache.set(cacheKey, result, 900);

    return res.status(200).send(result);
  }

  /**
   * GET /evolution-types/:id - Get evolution type by ID
   */
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new NotFoundError('Evolution Type');
    }

    const cacheKey = req.cache.generateKey('evolution-type', 'detail', id);

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const evolutionType = await evolutionTypeModel.getEvolutionTypeById(Number(id));

    if (!evolutionType) {
      throw new NotFoundError('Evolution Type');
    }

    const result = {
      status: true,
      message: 'Evolution type encontrado',
      evolutionType: {
        id: evolutionType.id,
        name: evolutionType.name,
        description: evolutionType.description,
        evolutionCount: evolutionType._count.digievolutions
      }
    };

    // Cache for 10 minutes
    await req.cache.set(cacheKey, result, 600);

    return res.status(200).send(result);
  }
}

export default EvolutionTypesController;
