import prisma from '../database/prisma';

interface LevelCreateInput {
  title: string;
}

class LevelRepository {
  async findAll() {
    return await prisma.level.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findById(id: number) {
    return await prisma.level.findUnique({
      where: { id },
      include: {
        digimons: {
          include: {
            type: true,
            attribute: true,
          },
        },
      },
    });
  }

  async create(data: LevelCreateInput) {
    return await prisma.level.create({
      data,
    });
  }

  async update(id: number, data: Partial<LevelCreateInput>) {
    return await prisma.level.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return await prisma.level.delete({
      where: { id },
    });
  }

  async count() {
    return await prisma.level.count();
  }
}

export default LevelRepository;
