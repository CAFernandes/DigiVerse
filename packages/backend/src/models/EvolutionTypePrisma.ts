import prisma from '../database/prisma';
import { EvolutionType } from '@prisma/client';

class EvolutionTypePrisma {
  /**
   * Get all evolution types with count of digievolutions
   */
  async getAllEvolutionTypes(): Promise<
    Array<EvolutionType & { _count: { digievolutions: number } }>
  > {
    return await prisma.evolutionType.findMany({
      include: {
        _count: {
          select: { digievolutions: true }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });
  }

  /**
   * Get evolution type by ID
   */
  async getEvolutionTypeById(id: number) {
    return await prisma.evolutionType.findUnique({
      where: { id },
      include: {
        _count: {
          select: { digievolutions: true }
        }
      }
    });
  }

  /**
   * Get evolution type by name
   */
  async getEvolutionTypeByName(name: string) {
    return await prisma.evolutionType.findUnique({
      where: { name },
      include: {
        _count: {
          select: { digievolutions: true }
        }
      }
    });
  }
}

export default EvolutionTypePrisma;
