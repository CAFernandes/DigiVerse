import prisma from '../database/prisma';
import { generateImageUrl } from '../utils/imageUrl';
import { Level } from '@prisma/client';
import { NotFoundError, DatabaseError, AlreadyExistsError } from '../errors/AppError';

class LevelPrisma {
  /**
   * Get all levels with Digimon count
   */
  async getAllLevels(): Promise<Array<Level & { _count: { digimons: number } }>> {
    try {
      return await prisma.level.findMany({
        include: {
          _count: {
            select: { digimons: true }
          }
        },
        orderBy: {
          id: 'asc'
        }
      });
    } catch (error) {
      throw new DatabaseError('Erro ao buscar levels', error);
    }
  }

  /**
   * Get level by ID with Digimon count
   */
  async getLevelById(id: number): Promise<Level & { _count: { digimons: number } }> {
    try {
      const level = await prisma.level.findUnique({
        where: { id },
        include: {
          _count: {
            select: { digimons: true }
          }
        }
      });

      if (!level) {
        throw new NotFoundError('Level');
      }

      return level;
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      throw new DatabaseError('Erro ao buscar level por ID', error);
    }
  }

  /**
   * Get all Digimons by level ID
   */
  async getDigimonsByLevel(levelId: number) {
    try {
      const digimons = await prisma.digimon.findMany({
        where: { levelId },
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
          name: 'asc'
        }
      });

      return digimons.map((digimon) => ({
        id: digimon.id,
        name: digimon.name,
        level: digimon.level.title,
        image: generateImageUrl(digimon.name)
      }));
    } catch (error) {
      throw new DatabaseError('Erro ao buscar Digimons por level', error);
    }
  }

  /**
   * Create new level (admin only)
   */
  async insert(title: string) {
    try {
      const level = await prisma.level.create({
        data: { title }
      });

      return {
        status: true,
        message: 'Level criado com sucesso',
        level
      };
    } catch (error: any) {
      if (error?.code === 'P2002') {
        throw new AlreadyExistsError('Level com este título');
      }
      throw new DatabaseError('Erro ao criar level', error);
    }
  }

  /**
   * Update level (admin only)
   */
  async update(id: number, title: string) {
    try {
      const level = await prisma.level.update({
        where: { id },
        data: { title }
      });

      return {
        status: true,
        message: 'Level atualizado com sucesso',
        level
      };
    } catch (error: any) {
      if (error?.code === 'P2025') {
        throw new NotFoundError('Level');
      }
      if (error?.code === 'P2002') {
        throw new AlreadyExistsError('Level com este título');
      }
      throw new DatabaseError('Erro ao atualizar level', error);
    }
  }

  /**
   * Delete level (admin only)
   */
  async delete(id: number) {
    try {
      await prisma.level.delete({
        where: { id }
      });

      return {
        status: true,
        message: `Level deletado com sucesso`,
        deleted: 1
      };
    } catch (error: any) {
      if (error?.code === 'P2025') {
        throw new NotFoundError('Level');
      }
      throw new DatabaseError('Erro ao deletar level', error);
    }
  }
}

export default LevelPrisma;
