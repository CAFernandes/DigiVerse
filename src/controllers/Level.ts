import { FastifyRequest, FastifyReply } from 'fastify';
import LevelPrisma from '../models/LevelPrisma';

const level = new LevelPrisma();

class Levels {
  async index(req: FastifyRequest, res: FastifyReply) {
    const levels = await level.index();
    return res.status(200).send(levels);
  }
  async show(req: FastifyRequest, res: FastifyReply) {
    const { leveling } = req.params as { leveling: string };
    const id = Number(leveling);
    if (isNaN(id)) {
      return res.status(406).send({ status: false, message: 'Not a number level' });
    }
    const digimons = await level.show(id);
    if (digimons.status) {
      return res.status(200).send(digimons);
    } else {
      return res.status(404).send(digimons);
    }
  }
  async insert(req: FastifyRequest, res: FastifyReply) {
    const { title } = req.body as { title: string };
    const inserted = await level.insert(title);
    if (inserted.status) {
      res.status(201).send(inserted);
    } else {
      res.status(400).send(inserted);
    }
  }
  async upadte(req: FastifyRequest, res: FastifyReply) {
    const { title, id } = req.body as { title: string; id: number };
    const updated = await level.update(title, id);
    if (updated.status) {
      res.status(201).send(updated);
    } else {
      res.status(400).send(updated);
    }
  }
  async delete(req: FastifyRequest, res: FastifyReply) {
    const { id } = req.body as { id: number };
    const deleted = await level.delete(id);
    if (deleted.status) {
      res.status(200).send(deleted);
    } else {
      res.status(500).send(deleted);
    }
  }
}
export default Levels;