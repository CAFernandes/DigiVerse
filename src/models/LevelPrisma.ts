import prisma from '../database/prisma';
import DigimonPrisma from './DigimonPrisma';

const digi = new DigimonPrisma();

class LevelPrisma {
  async index() {
    const levels = await prisma.level.findMany({
      orderBy: {
        id: 'asc'
      }
    });
    return levels;
  }

  async show(id: number) {
    // Get max level id
    const maxLevel = await prisma.level.findFirst({
      select: { id: true },
      orderBy: { id: 'desc' }
    });

    if (!maxLevel || id > maxLevel.id || id < 1) {
      return { status: false, message: `Not found this level: ${id}` };
    }

    const levels = await digi.getDigimonsByLevel(id);
    const digimons = [];

    for (const digimon of levels) {
      const digievoltuions = await digi.getDigievolutions(digimon.id);
      const degeevolutions = await digi.getDegeevolutions(digimon.id);
      digimons.push({ ...digimon, digievoltuions, degeevolutions });
    }

    return {
      status: true,
      message: `Find a total of ${digimons.length} digimons`,
      digimons
    };
  }

  async insert(title: string) {
    try {
      const level = await prisma.level.create({
        data: { title }
      });

      return {
        status: true,
        message: `Level inserted in ID: ${level.id}, of success`
      };
    } catch (e: any) {
      console.log(e);
      return {
        status: false,
        message: e?.message || 'Database error'
      };
    }
  }

  async update(title: string, id: number) {
    try {
      await prisma.level.update({
        where: { id },
        data: { title }
      });

      return { status: true, message: 'Level updated' };
    } catch (e: any) {
      console.log(e);
      return {
        status: false,
        message: e?.message || 'Database error'
      };
    }
  }

  async delete(id: number) {
    try {
      await prisma.level.delete({
        where: { id }
      });

      return {
        status: true,
        message: `Level at id: ${id}, success deleted`,
        deleted: 1
      };
    } catch (error: any) {
      console.log(error);
      return {
        status: false,
        message: error?.message || 'Database error',
        error
      };
    }
  }
}

export default LevelPrisma;
