import { FastifyRequest, FastifyReply } from 'fastify';
import LevelPrisma from '../models/LevelPrisma';
import { InvalidInputError } from '../errors/AppError';

const levelModel = new LevelPrisma();

class Levels {
  /**
   * GET /levels - List all levels with Digimon count
   */
  async index(req: FastifyRequest, res: FastifyReply) {
    // Verifica se o cache está disponível
    if (req.cache && req.cache.generateKey) {
      const cacheKey = req.cache.generateKey('levels', 'all');

      // Try cache first
      const cachedResult = await req.cache.get(cacheKey);
      if (cachedResult) {
        return res.status(200).send(cachedResult);
      }
    }

    const levels = await levelModel.getAllLevels();

    const result = {
      status: true,
      message: 'Levels encontrados',
      total: levels.length,
      levels: levels.map((level) => ({
        id: level.id,
        title: level.title,
        digimonCount: level._count.digimons
      }))
    };

    // Cache for 15 minutes (levels change rarely) se disponível
    if (req.cache && req.cache.set) {
      const cacheKey = req.cache.generateKey('levels', 'all');
      await req.cache.set(cacheKey, result, 900);
    }

    return res.status(200).send(result);
  }

  /**
   * GET /levels/:id - Get level by ID with Digimon count
   */
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new InvalidInputError('ID deve ser um número válido');
    }

    const cacheKey = req.cache.generateKey('level', 'detail', id);

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const level = await levelModel.getLevelById(Number(id));

    const result = {
      status: true,
      message: 'Level encontrado',
      level: {
        id: level.id,
        title: level.title,
        digimonCount: level._count.digimons
      }
    };

    // Cache for 15 minutes
    await req.cache.set(cacheKey, result, 900);

    return res.status(200).send(result);
  }

  /**
   * GET /levels/:id/digimons - Get all Digimons for a specific level
   */
  async getDigimonsByLevel(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new InvalidInputError('ID deve ser um número válido');
    }

    const cacheKey = req.cache.generateKey('level', 'digimons', id);

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const digimons = await levelModel.getDigimonsByLevel(Number(id));

    const result = {
      status: true,
      message: `${digimons.length} Digimon(s) encontrado(s)`,
      total: digimons.length,
      digimons
    };

    // Cache for 10 minutes
    await req.cache.set(cacheKey, result, 600);

    return res.status(200).send(result);
  }

  /**
   * POST /levels - Create new level (admin only)
   */
  async insert(req: FastifyRequest, res: FastifyReply) {
    const { title } = req.body as { title: string };
    const result = await levelModel.insert(title);

    // Invalidate cache
    await req.cache.deleteByPattern('levels:*');

    return res.status(201).send(result);
  }

  /**
   * PUT /levels - Update level (admin only)
   */
  async update(req: FastifyRequest, res: FastifyReply) {
    const { title, id } = req.body as { title: string; id: number };
    const result = await levelModel.update(id, title);

    // Invalidate cache
    await req.cache.delete(req.cache.generateKey('level', 'detail', id));
    await req.cache.deleteByPattern('levels:*');

    return res.status(200).send(result);
  }

  /**
   * DELETE /levels - Delete level (admin only)
   */
  async delete(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.body as { id: number };
    const result = await levelModel.delete(id);

    // Invalidate cache
    await req.cache.delete(req.cache.generateKey('level', 'detail', id));
    await req.cache.deleteByPattern('levels:*');

    return res.status(200).send(result);
  }
}

export default Levels;
