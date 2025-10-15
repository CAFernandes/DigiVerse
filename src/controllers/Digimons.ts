import { FastifyRequest, FastifyReply } from 'fastify';
import DigimonPrisma from '../models/DigimonPrisma';
import { NotFoundError, InvalidInputError } from '../errors/AppError';

interface DigimonInterface {
  "name": string,
  "level": number,
  "digievolutions": { after: number }[]
  "degievolutions": { before: number }[]
}

const digi = new DigimonPrisma();

class Digimons {
  async index(req: FastifyRequest, res: FastifyReply) {
    const cacheKey = req.cache.generateKey('digimons', 'all');

    // Tenta buscar do cache primeiro
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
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

    // Cache por 5 minutos (300 segundos)
    await req.cache.set(cacheKey, result, 300);

    return res.status(200).send(result);
  }
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new InvalidInputError('ID deve ser um número válido');
    }

    const cacheKey = req.cache.generateKey('digimon', 'detail', id);

    // Tenta buscar do cache primeiro
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const selected = await digi.getDigimonByID(Number(id));
    const digievoltuions = await digi.getDigievolutions(Number(id));
    const degeevolutions = await digi.getDegeevolutions(Number(id));

    const result = {
      status: true,
      message: 'Digimon encontrado',
      digimon: { ...selected.digimon, digievoltuions, degeevolutions }
    };

    // Cache por 10 minutos (600 segundos) para detalhes específicos
    await req.cache.set(cacheKey, result, 600);

    return res.status(200).send(result);
  }
  async find(req: FastifyRequest, res: FastifyReply) {
    const { name } = req.params as { name: string };

    const cacheKey = req.cache.generateKey('digimon', 'search', name.toLowerCase());

    // Tenta buscar do cache primeiro
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const banco = await digi.getDigimonsByName(String(name));
    let digimons = Array();
    for await (const digimon of banco) {
      const digievoltuions = await digi.getDigievolutions(digimon.id);
      const degeevolutions = await digi.getDegeevolutions(digimon.id);
      digimons.push({ ...digimon, digievoltuions, degeevolutions });
    }

    const result = {
      status: digimons.length > 0,
      message: digimons.length > 0 ? 'Digimon(s) find(s)' : 'No results',
      founds: digimons.length,
      digimons
    };

    // Cache por 5 minutos (300 segundos) para buscas
    await req.cache.set(cacheKey, result, 300);

    return res.status(digimons.length > 0 ? 200 : 202).send(result);
  }
  async insert(req: FastifyRequest, res: FastifyReply) {
    const result = await digi.insert(req.body as DigimonInterface);

    // Invalida cache relacionado a listagem de digimons
    await req.cache.deleteByPattern('digimons:*');

    return res.status(201).send({
      status: true,
      message: 'Digimon inserido com sucesso',
      id: result.digimon
    });
  }
  async update(req: FastifyRequest, res: FastifyReply) {
    const { digimon, id } = req.body as { digimon: any; id: number };
    const result = await digi.update(digimon, id);

    // Invalida cache específico do digimon e listagem geral
    await req.cache.delete(req.cache.generateKey('digimon', 'detail', id));
    await req.cache.deleteByPattern('digimons:*');

    return res.status(200).send({
      status: true,
      message: 'Digimon atualizado com sucesso',
      id: result.digimon
    });
  }
  async delete(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.body as { id: number };
    const result = await digi.delete(id);

    // Invalida cache específico do digimon e listagem geral
    await req.cache.delete(req.cache.generateKey('digimon', 'detail', id));
    await req.cache.deleteByPattern('digimons:*');

    return res.status(200).send(result);
  }
}

export default Digimons;