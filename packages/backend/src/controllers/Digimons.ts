import { FastifyRequest, FastifyReply } from 'fastify';
import DigimonPrisma from '../models/DigimonPrisma';
import { NotFoundError, InvalidInputError } from '../errors/AppError';

interface DigimonInterface {
  name: string;
  level: number;
  digievolutions: { after: number }[];
  degievolutions: { before: number }[];
}

const digi = new DigimonPrisma();

class Digimons {
  async index(req: FastifyRequest, res: FastifyReply) {
    // Verifica se o cache está disponível
    if (req.cache && req.cache.generateKey) {
      const cacheKey = req.cache.generateKey('digimons', 'all');

      // Tenta buscar do cache primeiro
      const cachedResult = await req.cache.get(cacheKey);
      if (cachedResult) {
        return res.status(200).send(cachedResult);
      }
    }

    const digimons = await digi.getAllDigimon();
    if (digimons.length === 0) {
      throw new NotFoundError('Digimons');
    }

    const result = {
      status: true,
      message: 'Digimon(s) encontrado(s)',
      founds: digimons.length,
      digimons
    };

    // Cache por 5 minutos (300 segundos) se disponível
    if (req.cache && req.cache.set) {
      const cacheKey = req.cache.generateKey('digimons', 'all');
      await req.cache.set(cacheKey, result, 300);
    }

    return res.status(200).send(result);
  }
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new InvalidInputError('ID deve ser um número válido');
    }

    // Verifica se o cache está disponível
    if (req.cache && req.cache.generateKey) {
      const cacheKey = req.cache.generateKey('digimon', 'detail', id);

      // Tenta buscar do cache primeiro
      const cachedResult = await req.cache.get(cacheKey);
      if (cachedResult) {
        return res.status(200).send(cachedResult);
      }
    }

    const selected = await digi.getDigimonByID(Number(id));
    const digievolutions = await digi.getDigievolutions(Number(id));
    const degeevolutions = await digi.getDegeevolutions(Number(id));

    const result = {
      status: true,
      message: 'Digimon encontrado',
      digimon: {
        ...selected.digimon,
        level: selected.digimon.title,  // Adiciona level explicitamente
        digievolutions,
        degeevolutions
      }
    };

    // Cache por 10 minutos (600 segundos) para detalhes específicos se disponível
    if (req.cache && req.cache.set) {
      const cacheKey = req.cache.generateKey('digimon', 'detail', id);
      await req.cache.set(cacheKey, result, 600);
    }

    return res.status(200).send(result);
  }
  async find(req: FastifyRequest, res: FastifyReply) {
    const { name } = req.params as { name: string };

    // Verifica se o cache está disponível
    if (req.cache && req.cache.generateKey) {
      const cacheKey = req.cache.generateKey('digimon', 'search', name.toLowerCase());

      // Tenta buscar do cache primeiro
      const cachedResult = await req.cache.get(cacheKey);
      if (cachedResult) {
        return res.status(200).send(cachedResult);
      }
    }

    const banco = await digi.getDigimonsByName(String(name));
    const digimons = [];
    for await (const digimon of banco) {
      const digievolutions = await digi.getDigievolutions(digimon.id);
      const degeevolutions = await digi.getDegeevolutions(digimon.id);
      digimons.push({ ...digimon, level: digimon.title, digievolutions, degeevolutions });
    }

    const result = {
      status: digimons.length > 0,
      message: digimons.length > 0 ? 'Digimon(s) find(s)' : 'No results',
      founds: digimons.length,
      digimons
    };

    // Cache por 5 minutos (300 segundos) para buscas se disponível
    if (req.cache && req.cache.set) {
      const cacheKey = req.cache.generateKey('digimon', 'search', name.toLowerCase());
      await req.cache.set(cacheKey, result, 300);
    }

    return res.status(digimons.length > 0 ? 200 : 202).send(result);
  }
  async insert(req: FastifyRequest, res: FastifyReply) {
    const result = await digi.insert(req.body as DigimonInterface);

    // Invalida cache relacionado a listagem de digimons se disponível
    if (req.cache && req.cache.deleteByPattern) {
      await req.cache.deleteByPattern('digimons:*');
    }

    return res.status(201).send({
      status: true,
      message: 'Digimon inserido com sucesso',
      id: result.digimon
    });
  }
  async update(req: FastifyRequest, res: FastifyReply) {
    const { digimon, id } = req.body as { digimon: any; id: number };
    const result = await digi.update(digimon, id);

    // Invalida cache específico do digimon e listagem geral se disponível
    if (req.cache && req.cache.delete) {
      await req.cache.delete(req.cache.generateKey('digimon', 'detail', id));
      await req.cache.deleteByPattern('digimons:*');
    }

    return res.status(200).send({
      status: true,
      message: 'Digimon atualizado com sucesso',
      id: result.digimon
    });
  }
  async delete(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.body as { id: number };
    const result = await digi.delete(id);

    // Invalida cache específico do digimon e listagem geral se disponível
    if (req.cache && req.cache.delete) {
      await req.cache.delete(req.cache.generateKey('digimon', 'detail', id));
      await req.cache.deleteByPattern('digimons:*');
    }

    return res.status(200).send(result);
  }

  /**
   * GET /digimon/filter - Advanced filter with multiple criteria
   */
  async filter(req: FastifyRequest, res: FastifyReply) {
    const { name, levelId, typeId, attributeId, page, limit } = req.query as {
      name?: string;
      levelId?: string;
      typeId?: string;
      attributeId?: string;
      page?: string;
      limit?: string;
    };

    const filters = {
      name,
      levelId: levelId ? parseInt(levelId) : undefined,
      typeId: typeId ? parseInt(typeId) : undefined,
      attributeId: attributeId ? parseInt(attributeId) : undefined,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 50
    };

    // Verifica se o cache está disponível
    if (req.cache && req.cache.generateKey) {
      // Generate cache key based on filters
      const cacheKey = req.cache.generateKey('digimon', 'filter', JSON.stringify(filters));

      // Try cache first
      const cachedResult = await req.cache.get(cacheKey);
      if (cachedResult) {
        return res.status(200).send(cachedResult);
      }
    }

    const result = await digi.filterDigimons(filters);

    const response = {
      status: true,
      message: `${result.pagination.total} Digimon(s) encontrado(s)`,
      ...result
    };

    // Cache for 5 minutes se disponível
    if (req.cache && req.cache.set) {
      const cacheKey = req.cache.generateKey('digimon', 'filter', JSON.stringify(filters));
      await req.cache.set(cacheKey, response, 300);
    }

    return res.status(200).send(response);
  }

  /**
   * GET /digimon/:id/evolution-tree - Get full evolution tree
   */
  async evolutionTree(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new InvalidInputError('ID deve ser um número válido');
    }

    // Verifica se o cache está disponível
    if (req.cache && req.cache.generateKey) {
      const cacheKey = req.cache.generateKey('digimon', 'evolution-tree', id);

      // Try cache first
      const cachedResult = await req.cache.get(cacheKey);
      if (cachedResult) {
        return res.status(200).send(cachedResult);
      }
    }

    const tree = await digi.getEvolutionTree(Number(id));

    if (!tree) {
      throw new NotFoundError('Digimon');
    }

    const response = {
      status: true,
      message: 'Árvore evolutiva encontrada',
      tree
    };

    // Cache for 15 minutes (evolution trees are less frequently updated) se disponível
    if (req.cache && req.cache.set) {
      const cacheKey = req.cache.generateKey('digimon', 'evolution-tree', id);
      await req.cache.set(cacheKey, response, 900);
    }

    return res.status(200).send(response);
  }
}

export default Digimons;
