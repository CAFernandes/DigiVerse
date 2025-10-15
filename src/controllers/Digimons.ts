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
    const digimons = await digi.getAllDigimon();
    if (digimons.length === 0) {
      throw new NotFoundError('Digimons');
    }
    return res.status(200).send({
      status: true,
      message: 'Digimon(s) encontrado(s)',
      founds: digimons.length,
      digimons
    });
  }
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      throw new InvalidInputError('ID deve ser um número válido');
    }

    const selected = await digi.getDigimonByID(Number(id));
    const digievoltuions = await digi.getDigievolutions(Number(id));
    const degeevolutions = await digi.getDegeevolutions(Number(id));

    return res.status(200).send({
      status: true,
      message: 'Digimon encontrado',
      digimon: { ...selected.digimon, digievoltuions, degeevolutions }
    });
  }
  async find(req: FastifyRequest, res: FastifyReply) {
    const { name } = req.params as { name: string };
    const banco = await digi.getDigimonsByName(String(name));
    let digimons = Array();
    for await (const digimon of banco) {
      const digievoltuions = await digi.getDigievolutions(digimon.id);
      const degeevolutions = await digi.getDegeevolutions(digimon.id);
      digimons.push({ ...digimon, digievoltuions, degeevolutions });
    }
    if (digimons.length > 0) {
      return res.status(200).send({
        status: true, message: 'Digimon(s) find(s)',
        founds: digimons.length,
        digimons
      });
    } else {
      return res.status(202).send({
        status: false, message: 'No results',
        founds: digimons.length,
        digimons
      });
    }
  }
  async insert(req: FastifyRequest, res: FastifyReply) {
    const result = await digi.insert(req.body as DigimonInterface);
    return res.status(201).send({
      status: true,
      message: 'Digimon inserido com sucesso',
      id: result.digimon
    });
  }
  async update(req: FastifyRequest, res: FastifyReply) {
    const { digimon, id } = req.body as { digimon: any; id: number };
    const result = await digi.update(digimon, id);
    return res.status(200).send({
      status: true,
      message: 'Digimon atualizado com sucesso',
      id: result.digimon
    });
  }
  async delete(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.body as { id: number };
    const result = await digi.delete(id);
    return res.status(200).send(result);
  }
}

export default Digimons;