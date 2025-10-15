import prisma from '../database/prisma';
import { Attribute } from '@prisma/client';

class AttributePrisma {
  /**
   * Get all attributes with count of Digimons
   */
  async getAllAttributes(): Promise<Array<Attribute & { _count: { digimons: number } }>> {
    return await prisma.attribute.findMany({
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
   * Get attribute by ID with Digimons
   */
  async getAttributeById(id: number) {
    return await prisma.attribute.findUnique({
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
   * Get attribute by name
   */
  async getAttributeByName(name: string) {
    return await prisma.attribute.findUnique({
      where: { name },
      include: {
        _count: {
          select: { digimons: true }
        }
      }
    });
  }
}

export default AttributePrisma;
