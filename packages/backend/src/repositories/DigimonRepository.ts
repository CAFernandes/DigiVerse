import prisma from '../database/prisma';

interface DigimonCreateInput {
  name: string;
  levelId: number;
  typeId?: number;
  attributeId?: number;
}

class DigimonRepository {
  async findAll() {
    return await prisma.digimon.findMany({
      include: {
        level: true,
        type: true,
        attribute: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findById(id: number) {
    return await prisma.digimon.findUnique({
      where: { id },
      include: {
        level: true,
        type: true,
        attribute: true,
        evolvesTo: {
          include: {
            after: {
              include: {
                level: true,
              },
            },
            evolutionType: true,
          },
        },
        evolvesFrom: {
          include: {
            digimon: {
              include: {
                level: true,
              },
            },
            evolutionType: true,
          },
        },
      },
    });
  }

  async findByName(name: string) {
    return await prisma.digimon.findMany({
      where: {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      },
      include: {
        level: true,
        type: true,
        attribute: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findByLevel(levelId: number) {
    return await prisma.digimon.findMany({
      where: {
        levelId: levelId,
      },
      include: {
        level: true,
        type: true,
        attribute: true,
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  async create(data: DigimonCreateInput) {
    return await prisma.digimon.create({
      data,
      include: {
        level: true,
        type: true,
        attribute: true,
      },
    });
  }

  async update(id: number, data: Partial<DigimonCreateInput>) {
    return await prisma.digimon.update({
      where: { id },
      data,
      include: {
        level: true,
        type: true,
        attribute: true,
      },
    });
  }

  async delete(id: number) {
    return await prisma.digimon.delete({
      where: { id },
    });
  }

  async getEvolutions(id: number) {
    return await prisma.digievolution.findMany({
      where: {
        digimonId: id,
      },
      include: {
        after: {
          include: {
            level: true,
          },
        },
        evolutionType: true,
      },
    });
  }

  async getPreEvolutions(id: number) {
    return await prisma.digievolution.findMany({
      where: {
        afterId: id,
      },
      include: {
        digimon: {
          include: {
            level: true,
          },
        },
        evolutionType: true,
      },
    });
  }
}

export default DigimonRepository;
