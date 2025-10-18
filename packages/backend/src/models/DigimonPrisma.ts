import prisma from '../database/prisma';
import {
  NotFoundError,
  DatabaseError,
  AlreadyExistsError,
  ValidationError,
  AppError
} from '../errors/AppError';
import { generateImageUrl } from '../utils/imageUrl';

interface DigimonInterface {
  name: string;
  level: number;
  digievolutions: { after: number }[];
  degievolutions: { before: number }[];
}

class DigimonPrisma {
  async getAllDigimon() {
    const digimons = await prisma.digimon.findMany({
      select: {
        id: true,
        name: true,
        level: {
          select: {
            id: true,
            title: true
          }
        },
        type: {
          select: {
            id: true,
            name: true
          }
        },
        attribute: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: {
        id: 'asc'
      }
    });

    return digimons.map((digimon) => ({
      id: digimon.id,
      name: digimon.name,
      title: digimon.level.title,
      levelId: digimon.level.id,
      type: digimon.type?.name || null,
      typeId: digimon.type?.id || null,
      attribute: digimon.attribute?.name || null,
      attributeId: digimon.attribute?.id || null,
      image: generateImageUrl(digimon.name)
    }));
  }

  async getDigimonByID(id: number) {
    try {
      const digimon = await prisma.digimon.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          level: {
            select: {
              id: true,
              title: true
            }
          },
          type: {
            select: {
              id: true,
              name: true
            }
          },
          attribute: {
            select: {
              id: true,
              name: true
            }
          }
        }
      });

      if (!digimon) {
        throw new NotFoundError('Digimon');
      }

      return {
        status: true,
        digimon: {
          id: digimon.id,
          name: digimon.name,
          title: digimon.level.title,
          levelId: digimon.level.id,
          type: digimon.type?.name || null,
          typeId: digimon.type?.id || null,
          attribute: digimon.attribute?.name || null,
          attributeId: digimon.attribute?.id || null,
          image: generateImageUrl(digimon.name)
        }
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new DatabaseError('Erro ao buscar Digimon por ID', error);
    }
  }

  async getDigimonsByName(name: string) {
    const digimons = await prisma.digimon.findMany({
      where: {
        name: {
          contains: name,
          mode: 'insensitive'
        }
      },
      select: {
        id: true,
        name: true,
        level: {
          select: {
            title: true
          }
        }
      },
      orderBy: {
        id: 'asc'
      }
    });

    return digimons.map((digimon) => ({
      id: digimon.id,
      name: digimon.name,
      title: digimon.level.title,
      image: generateImageUrl(digimon.name)
    }));
  }

  async getDigimonsByLevel(levelId: number) {
    const digimons = await prisma.digimon.findMany({
      where: {
        levelId: levelId
      },
      select: {
        id: true,
        name: true,
        level: {
          select: {
            title: true
          }
        }
      },
      orderBy: {
        id: 'asc'
      }
    });

    return digimons.map((digimon) => ({
      id: digimon.id,
      name: digimon.name,
      title: digimon.level.title,
      image: generateImageUrl(digimon.name)
    }));
  }

  async getDigievolutions(id: number) {
    const evolutions = await prisma.digievolution.findMany({
      where: {
        digimonId: id
      },
      select: {
        after: {
          select: {
            id: true,
            name: true,
            level: {
              select: {
                title: true
              }
            }
          }
        }
      }
    });

    return evolutions
      .filter((evo) => evo.after !== null)
      .map((evo) => ({
        id: evo.after!.id,
        name: evo.after!.name,
        level: evo.after!.level.title,
        image: generateImageUrl(evo.after!.name)
      }));
  }

  async getDegeevolutions(id: number) {
    const devolutions = await prisma.digievolution.findMany({
      where: {
        afterId: id
      },
      select: {
        digimon: {
          select: {
            id: true,
            name: true,
            level: {
              select: {
                title: true
              }
            }
          }
        }
      }
    });

    return devolutions.map((devo) => ({
      id: devo.digimon.id,
      name: devo.digimon.name,
      level: devo.digimon.level.title,
      image: generateImageUrl(devo.digimon.name)
    }));
  }

  async insert(digimon: DigimonInterface) {
    const { name, level, digievolutions, degievolutions } = digimon;

    try {
      const result = await prisma.$transaction(async (tx) => {
        // Get default evolution type (Normal)
        const normalEvolutionType = await tx.evolutionType.findFirst({
          where: { name: 'Normal' }
        });

        if (!normalEvolutionType) {
          throw new Error('Normal evolution type not found');
        }

        // Create digimon
        const newDigimon = await tx.digimon.create({
          data: {
            name,
            levelId: level
          }
        });

        // Create digievolutions
        if (digievolutions && digievolutions.length > 0) {
          await tx.digievolution.createMany({
            data: digievolutions.map((evo) => ({
              digimonId: newDigimon.id,
              afterId: evo.after,
              evolutionTypeId: normalEvolutionType.id
            }))
          });
        }

        // Create degievolutions (reverse relationships)
        if (degievolutions && degievolutions.length > 0) {
          await tx.digievolution.createMany({
            data: degievolutions.map((devo) => ({
              digimonId: devo.before,
              afterId: newDigimon.id,
              evolutionTypeId: normalEvolutionType.id
            }))
          });
        }

        return newDigimon;
      });

      return { status: true, digimon: result.id };
    } catch (error: any) {
      if (error instanceof AppError) {
        throw error;
      }
      // Verifica se é erro de unicidade (nome duplicado)
      if (error?.code === 'P2002') {
        throw new AlreadyExistsError('Digimon com este nome');
      }
      throw new DatabaseError('Erro ao inserir Digimon', error);
    }
  }

  async update(digimon: DigimonInterface, id: number) {
    const { name, level, digievolutions, degievolutions } = digimon;

    try {
      await prisma.$transaction(async (tx) => {
        // Get default evolution type (Normal)
        const normalEvolutionType = await tx.evolutionType.findFirst({
          where: { name: 'Normal' }
        });

        if (!normalEvolutionType) {
          throw new Error('Normal evolution type not found');
        }

        // Update digimon
        await tx.digimon.update({
          where: { id },
          data: {
            name,
            levelId: level
          }
        });

        // Note: This simple implementation adds new evolutions without removing old ones
        // For a complete update, you might want to delete existing evolutions first

        // Add new digievolutions
        if (digievolutions && digievolutions.length > 0) {
          await tx.digievolution.createMany({
            data: digievolutions.map((evo) => ({
              digimonId: id,
              afterId: evo.after,
              evolutionTypeId: normalEvolutionType.id
            })),
            skipDuplicates: true
          });
        }

        // Add new degievolutions
        if (degievolutions && degievolutions.length > 0) {
          await tx.digievolution.createMany({
            data: degievolutions.map((devo) => ({
              digimonId: devo.before,
              afterId: id,
              evolutionTypeId: normalEvolutionType.id
            })),
            skipDuplicates: true
          });
        }
      });

      return { status: true, digimon: id };
    } catch (error: any) {
      if (error instanceof AppError) {
        throw error;
      }
      // Verifica se o Digimon existe
      if (error?.code === 'P2025') {
        throw new NotFoundError('Digimon');
      }
      // Verifica se é erro de unicidade (nome duplicado)
      if (error?.code === 'P2002') {
        throw new AlreadyExistsError('Digimon com este nome');
      }
      throw new DatabaseError('Erro ao atualizar Digimon', error);
    }
  }

  async delete(id: number) {
    try {
      await prisma.digimon.delete({
        where: { id }
      });

      return {
        status: true,
        message: `Digimon at id: ${id}, success deleted`,
        deleted: 1
      };
    } catch (error: any) {
      if (error instanceof AppError) {
        throw error;
      }
      // Verifica se o Digimon existe
      if (error?.code === 'P2025') {
        throw new NotFoundError('Digimon');
      }
      throw new DatabaseError('Erro ao deletar Digimon', error);
    }
  }

  /**
   * Advanced filter with multiple criteria
   */
  async filterDigimons(filters: {
    name?: string;
    levelId?: number;
    typeId?: number;
    attributeId?: number;
    page?: number;
    limit?: number;
  }) {
    const { name, levelId, typeId, attributeId, page = 1, limit = 50 } = filters;

    const where: any = {};

    if (name) {
      where.name = {
        contains: name,
        mode: 'insensitive'
      };
    }

    if (levelId) {
      where.levelId = levelId;
    }

    if (typeId) {
      where.typeId = typeId;
    }

    if (attributeId) {
      where.attributeId = attributeId;
    }

    const skip = (page - 1) * limit;

    const [digimons, total] = await Promise.all([
      prisma.digimon.findMany({
        where,
        select: {
          id: true,
          name: true,
          level: {
            select: {
              id: true,
              title: true
            }
          },
          type: {
            select: {
              id: true,
              name: true
            }
          },
          attribute: {
            select: {
              id: true,
              name: true
            }
          }
        },
        orderBy: {
          name: 'asc'
        },
        skip,
        take: limit
      }),
      prisma.digimon.count({ where })
    ]);

    return {
      digimons: digimons.map((d) => ({
        id: d.id,
        name: d.name,
        level: d.level.title,
        levelId: d.level.id,
        type: d.type?.name || null,
        typeId: d.type?.id || null,
        attribute: d.attribute?.name || null,
        attributeId: d.attribute?.id || null,
        image: generateImageUrl(d.name)
      })),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get full evolution tree for a Digimon (recursive)
   */
  async getEvolutionTree(id: number) {
    const visited = new Set<number>();

    const buildTree = async (
      digimonId: number,
      direction: 'forward' | 'backward' | 'both'
    ): Promise<any> => {
      if (visited.has(digimonId)) {
        return null; // Prevent infinite loops
      }

      visited.add(digimonId);

      const digimon = await prisma.digimon.findUnique({
        where: { id: digimonId },
        select: {
          id: true,
          name: true,
          level: {
            select: {
              id: true,
              title: true
            }
          },
          type: {
            select: {
              name: true
            }
          },
          attribute: {
            select: {
              name: true
            }
          }
        }
      });

      if (!digimon) {
        return null;
      }

      const node: any = {
        id: digimon.id,
        name: digimon.name,
        level: digimon.level.title,
        levelId: digimon.level.id,
        type: digimon.type?.name || null,
        attribute: digimon.attribute?.name || null,
        image: generateImageUrl(digimon.name)
      };

      // Get evolutions (forward)
      if (direction === 'forward' || direction === 'both') {
        const evolutions = await prisma.digievolution.findMany({
          where: { digimonId },
          select: {
            after: {
              select: {
                id: true
              }
            },
            evolutionType: {
              select: {
                name: true
              }
            }
          }
        });

        if (evolutions.length > 0) {
          node.evolvesTo = await Promise.all(
            evolutions
              .filter((evo) => evo.after !== null && !visited.has(evo.after.id))
              .map(async (evo) => ({
                evolutionType: evo.evolutionType.name,
                ...(await buildTree(evo.after!.id, 'forward'))
              }))
          );
        }
      }

      // Get pre-evolutions (backward)
      if (direction === 'backward' || direction === 'both') {
        const preEvolutions = await prisma.digievolution.findMany({
          where: { afterId: digimonId },
          select: {
            digimon: {
              select: {
                id: true
              }
            },
            evolutionType: {
              select: {
                name: true
              }
            }
          }
        });

        if (preEvolutions.length > 0) {
          node.evolvesFrom = await Promise.all(
            preEvolutions
              .filter((devo) => !visited.has(devo.digimon.id))
              .map(async (devo) => ({
                evolutionType: devo.evolutionType.name,
                ...(await buildTree(devo.digimon.id, 'backward'))
              }))
          );
        }
      }

      return node;
    };

    return await buildTree(id, 'both');
  }
}

export default DigimonPrisma;
