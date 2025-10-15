import prisma from '../database/prisma';
import { Type } from '@prisma/client';

class TypePrisma {
  /**
   * Get all types with count of Digimons
   */
  async getAllTypes(): Promise<Array<Type & { _count: { digimons: number } }>> {
    return await prisma.type.findMany({
      include: {
        _count: {
          select: { digimons: true }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });
  }

  /**
   * Get type by ID with Digimons
   */
  async getTypeById(id: number) {
    return await prisma.type.findUnique({
      where: { id },
      include: {
        digimons: {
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
        }
      }
    });
  }

  /**
   * Get type by name
   */
  async getTypeByName(name: string) {
    return await prisma.type.findUnique({
      where: { name },
      include: {
        _count: {
          select: { digimons: true }
        }
      }
    });
  }
}

export default TypePrisma;
