import { FastifyRequest, FastifyReply } from 'fastify';
import DigimonPrisma from '../models/DigimonPrisma';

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
      return res.status(404).send({ status: false, message: 'Not found digimons in database' });
    } else {
      return res.status(200).send({ status: true, message: 'Digimon(s) find(s)', founds: digimons.length, digimons });
    }
  }
  async show(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.params as { id: string };

    if (isNaN(Number(id))) {
      return res.status(406).send({ status: false, message: 'Not a number id' });
    }

    const selected = await digi.getDigimonByID(Number(id));
    if (selected.status) {
      const digievoltuions = await digi.getDigievolutions(Number(id));
      const degeevolutions = await digi.getDegeevolutions(Number(id));

      return res.status(200).send({
        status: true, message: 'Digimon find',
        digimon: { ...selected.digimon, digievoltuions, degeevolutions }
      });
    } else {
      return res.status(404).send(selected);
    }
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
    const { status, digimon, error } = await digi.insert(req.body as DigimonInterface);
    if (status) {
      return res.status(201).send({
        status,
        message: 'Digimon inserido com sucess',
        id: digimon
      });
    } else {
      return res.status(500).send({
        status,
        message: 'Houve erro ao inserir o digimon',
        error
      });
    }
  }
  async update(req: FastifyRequest, res: FastifyReply) {
    const { digimon, id } = req.body as { digimon: any; id: number };
    const updated = await digi.update(digimon, id);
    if (updated.status) {
      res.status(201).send(updated);
    } else {
      res.status(400).send(updated);
    }
  }
  async delete(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.body as { id: number };
    const deleted = await digi.delete(id);
    if (deleted.status) {
      res.status(200).send(deleted);
    } else {
      res.status(500).send(deleted);
    }
  }
}

export default Digimons;