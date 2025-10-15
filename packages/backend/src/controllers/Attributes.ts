import { FastifyRequest, FastifyReply } from 'fastify';
import AttributePrisma from '../models/AttributePrisma';
import { NotFoundError } from '../errors/AppError';

const attributeModel = new AttributePrisma();

class AttributesController {
  /**
   * GET /attributes - List all attributes
   */
  async index(req: FastifyRequest, res: FastifyReply) {
    const cacheKey = req.cache.generateKey('attributes', 'all');

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const attributes = await attributeModel.getAllAttributes();

    if (attributes.length === 0) {
      throw new NotFoundError('Attributes');
    }

    const result = {
      status: true,
      message: 'Attributes encontrados',
      total: attributes.length,
      attributes: attributes.map((attr) => ({
        id: attr.id,
        name: attr.name,
        digimonCount: attr._count.digimons
      }))
    };

    // Cache for 15 minutes
    await req.cache.set(cacheKey, result, 900);

    return res.status(200).send(result);
  }

  /**
   * GET /attributes/:id - Get attribute by ID with Digimons
   */
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new NotFoundError('Attribute');
    }

    const cacheKey = req.cache.generateKey('attribute', 'detail', id);

    // Try cache first
    const cachedResult = await req.cache.get(cacheKey);
    if (cachedResult) {
      return res.status(200).send(cachedResult);
    }

    const attribute = await attributeModel.getAttributeById(Number(id));

    if (!attribute) {
      throw new NotFoundError('Attribute');
    }

    const result = {
      status: true,
      message: 'Attribute encontrado',
      attribute: {
        id: attribute.id,
        name: attribute.name,
        digimons: attribute.digimons.map((d) => ({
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

export default AttributesController;
