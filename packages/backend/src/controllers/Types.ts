import { FastifyRequest, FastifyReply } from 'fastify';
import TypePrisma from '../models/TypePrisma';
import { NotFoundError } from '../errors/AppError';

const typeModel = new TypePrisma();

class TypesController {
  /**
   * GET /types - List all types
   */
  async index(req: FastifyRequest, res: FastifyReply) {
    const cacheKey = req.cache.generateKey('types', 'all');

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const types = await typeModel.getAllTypes();

    if (types.length === 0) {
      throw new NotFoundError('Types');
    }

    const result = {
      status: true,
      message: 'Types encontrados',
      total: types.length,
      types: types.map((type) => ({
        id: type.id,
        name: type.name,
        digimonCount: type._count.digimons
      }))
    };

    // Cache for 15 minutes
    await req.cache.set(cacheKey, result, 900);

    return res.status(200).send(result);
  }

  /**
   * GET /types/:id - Get type by ID with Digimons
   */
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new NotFoundError('Type');
    }

    const cacheKey = req.cache.generateKey('type', 'detail', id);

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const type = await typeModel.getTypeById(Number(id));

    if (!type) {
      throw new NotFoundError('Type');
    }

    const result = {
      status: true,
      message: 'Type encontrado',
      type: {
        id: type.id,
        name: type.name,
        digimons: type.digimons.map((d) => ({
          id: d.id,
          name: d.name,
          level: d.level.title
        }))
      }
    };

    // Cache for 10 minutes
    await req.cache.set(cacheKey, result, 600);

    return res.status(200).send(result);
  }
}

export default TypesController;
