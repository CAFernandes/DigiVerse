import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import DigimonPrisma from '../../../src/models/DigimonPrisma';
import { NotFoundError } from '../../../src/errors/AppError';

// Mock do Prisma Client
jest.mock('../../../src/database/prisma', () => ({
  __esModule: true,
  default: {
    digimon: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      findFirst: jest.fn(),
    },
  },
}));

import prisma from '../../../src/database/prisma';

const mockDigimon = prisma.digimon as any;

describe('DigimonPrisma Model', () => {
  let digimonModel: DigimonPrisma;

  beforeEach(() => {
    digimonModel = new DigimonPrisma();
    jest.clearAllMocks();
  });

  describe('getAllDigimon', () => {
    it('should return all digimons with correct format', async () => {
      const mockDigimons = [
        {
          id: 1,
          name: 'Agumon',
          level: { id: 2, title: 'Rookie' },
          type: { id: 1, name: 'Vaccine' },
          attribute: { id: 1, name: 'Fire' }
        },
        {
          id: 2,
          name: 'Gabumon',
          level: { id: 2, title: 'Rookie' },
          type: { id: 2, name: 'Data' },
          attribute: { id: 2, name: 'Water' }
        }
      ];

      mockDigimon.findMany.mockResolvedValue(mockDigimons);

      // Mock environment variables
      process.env.URL_APP = 'http://localhost';
      process.env.PORT = '3000';

      const result = await digimonModel.getAllDigimon();

      expect(mockDigimon.findMany).toHaveBeenCalledWith({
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

      expect(result).toEqual([
        {
          id: 1,
          name: 'Agumon',
          title: 'Rookie',
          levelId: 2,
          type: 'Vaccine',
          typeId: 1,
          attribute: 'Fire',
          attributeId: 1,
          image: 'http://localhost:3000/images/Agumon.jpg'
        },
        {
          id: 2,
          name: 'Gabumon',
          title: 'Rookie',
          levelId: 2,
          type: 'Data',
          typeId: 2,
          attribute: 'Water',
          attributeId: 2,
          image: 'http://localhost:3000/images/Gabumon.jpg'
        }
      ]);
    });

    it('should return empty array when no digimons found', async () => {
      mockDigimon.findMany.mockResolvedValue([]);

      const result = await digimonModel.getAllDigimon();

      expect(result).toEqual([]);
    });
  });

  describe('getDigimonByID', () => {
    it('should return digimon when found', async () => {
      const mockDigimonData = {
        id: 1,
        name: 'Agumon',
        level: { id: 2, title: 'Rookie' },
        type: { id: 1, name: 'Vaccine' },
        attribute: { id: 1, name: 'Fire' }
      };

      mockDigimon.findUnique.mockResolvedValue(mockDigimonData);

      process.env.URL_APP = 'http://localhost';

      const result = await digimonModel.getDigimonByID(1);

      expect(mockDigimon.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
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

      expect(result).toEqual({
        status: true,
        digimon: {
          id: 1,
          name: 'Agumon',
          title: 'Rookie',
          levelId: 2,
          type: 'Vaccine',
          typeId: 1,
          attribute: 'Fire',
          attributeId: 1,
          image: 'http://localhost:3000/images/Agumon.jpg'
        }
      });
    });

    it('should throw NotFoundError when digimon not found', async () => {
      mockDigimon.findUnique.mockResolvedValue(null);

      await expect(digimonModel.getDigimonByID(999)).rejects.toThrow(NotFoundError);
      await expect(digimonModel.getDigimonByID(999)).rejects.toThrow('Digimon não encontrado');
    });

    it('should handle database errors', async () => {
      mockDigimon.findUnique.mockRejectedValue(new Error('Database error'));

      await expect(digimonModel.getDigimonByID(1)).rejects.toThrow('Erro ao buscar Digimon por ID');
    });
  });
});