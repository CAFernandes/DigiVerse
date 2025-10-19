import { PrismaClient } from '@prisma/client';
import { mockDeep, DeepMockProxy } from 'jest-mock-extended';
import RefreshTokenService from '../../../src/services/refreshToken';
import crypto from 'crypto';

// Mock do Prisma Client
jest.mock('../../../src/database/prisma', () => ({
  __esModule: true,
  default: mockDeep<PrismaClient>(),
}));

describe('RefreshTokenService', () => {
  let prismaMock: DeepMockProxy<PrismaClient>;
  let refreshTokenService: RefreshTokenService;

  beforeEach(() => {
    prismaMock = mockDeep<PrismaClient>();
    refreshTokenService = new RefreshTokenService(prismaMock as any);
    jest.clearAllMocks();
  });

  describe('generateRefreshToken', () => {
    it('deve gerar um refresh token válido', async () => {
      const userId = 'user123';
      const mockToken = {
        id: 1,
        token: crypto.randomBytes(64).toString('hex'),
        userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        revokedAt: null
      };

      prismaMock.refreshToken.create.mockResolvedValue(mockToken);

      const token = await refreshTokenService.generateRefreshToken(userId);

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.length).toBeGreaterThan(0);
      expect(prismaMock.refreshToken.create).toHaveBeenCalledTimes(1);
    });

    it('deve armazenar o token no banco de dados', async () => {
      const userId = 'user123';
      const mockToken = {
        id: 1,
        token: 'test-token',
        userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        revokedAt: null
      };

      prismaMock.refreshToken.create.mockResolvedValue(mockToken);

      await refreshTokenService.generateRefreshToken(userId);

      expect(prismaMock.refreshToken.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            userId,
            token: expect.any(String),
            expiresAt: expect.any(Date)
          })
        })
      );
    });
  });

  describe('validateRefreshToken', () => {
    it('deve validar um token válido', async () => {
      const token = 'valid-token';
      const userId = 'user123';
      const mockTokenData = {
        id: 1,
        token,
        userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        revokedAt: null
      };

      prismaMock.refreshToken.findUnique.mockResolvedValue(mockTokenData);

      const result = await refreshTokenService.validateRefreshToken(token);

      expect(result).toEqual({ userId });
      expect(prismaMock.refreshToken.findUnique).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({ token })
        })
      );
    });

    it('deve retornar null para token expirado', async () => {
      const token = 'expired-token';
      const mockTokenData = {
        id: 1,
        token,
        userId: 'user123',
        expiresAt: new Date(Date.now() - 1000), // Expirado
        createdAt: new Date(),
        revokedAt: null
      };

      prismaMock.refreshToken.findUnique.mockResolvedValue(mockTokenData);

      const result = await refreshTokenService.validateRefreshToken(token);

      expect(result).toBeNull();
    });

    it('deve retornar null para token revogado', async () => {
      const token = 'revoked-token';
      const mockTokenData = {
        id: 1,
        token,
        userId: 'user123',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        revokedAt: new Date() // Revogado
      };

      prismaMock.refreshToken.findUnique.mockResolvedValue(mockTokenData);

      const result = await refreshTokenService.validateRefreshToken(token);

      expect(result).toBeNull();
    });

    it('deve retornar null para token inexistente', async () => {
      const token = 'non-existent-token';

      prismaMock.refreshToken.findUnique.mockResolvedValue(null);

      const result = await refreshTokenService.validateRefreshToken(token);

      expect(result).toBeNull();
    });
  });

  describe('revokeRefreshToken', () => {
    it('deve revogar um token com sucesso', async () => {
      const token = 'token-to-revoke';
      const mockTokenData = {
        id: 1,
        token,
        userId: 'user123',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        revokedAt: new Date()
      };

      prismaMock.refreshToken.update.mockResolvedValue(mockTokenData);

      const result = await refreshTokenService.revokeRefreshToken(token);

      expect(result).toBe(true);
      expect(prismaMock.refreshToken.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { token },
          data: expect.objectContaining({
            revokedAt: expect.any(Date)
          })
        })
      );
    });

    it('deve retornar false em caso de erro', async () => {
      const token = 'token-to-revoke';

      prismaMock.refreshToken.update.mockRejectedValue(new Error('Database error'));

      const result = await refreshTokenService.revokeRefreshToken(token);

      expect(result).toBe(false);
    });
  });

  describe('revokeAllUserTokens', () => {
    it('deve revogar todos os tokens de um usuário', async () => {
      const userId = 'user123';

      prismaMock.refreshToken.updateMany.mockResolvedValue({ count: 3 });

      const result = await refreshTokenService.revokeAllUserTokens(userId);

      expect(result).toBe(3);
      expect(prismaMock.refreshToken.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            userId,
            revokedAt: null
          },
          data: expect.objectContaining({
            revokedAt: expect.any(Date)
          })
        })
      );
    });

    it('deve retornar 0 em caso de erro', async () => {
      const userId = 'user123';

      prismaMock.refreshToken.updateMany.mockRejectedValue(new Error('Database error'));

      const result = await refreshTokenService.revokeAllUserTokens(userId);

      expect(result).toBe(0);
    });
  });

  describe('cleanupExpiredTokens', () => {
    it('deve deletar tokens expirados', async () => {
      prismaMock.refreshToken.deleteMany.mockResolvedValue({ count: 5 });

      const result = await refreshTokenService.cleanupExpiredTokens();

      expect(result).toBe(5);
      expect(prismaMock.refreshToken.deleteMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            OR: [
              {
                expiresAt: {
                  lt: expect.any(Date)
                }
              },
              {
                revokedAt: {
                  not: null
                }
              }
            ]
          }
        })
      );
    });

    it('deve retornar 0 em caso de erro', async () => {
      prismaMock.refreshToken.deleteMany.mockRejectedValue(new Error('Database error'));

      const result = await refreshTokenService.cleanupExpiredTokens();

      expect(result).toBe(0);
    });
  });

  describe('getRefreshTokenExpiry', () => {
    it('deve retornar o tempo de expiração correto', () => {
      const expiry = refreshTokenService.getRefreshTokenExpiry();

      expect(expiry).toBe(7 * 24 * 60 * 60 * 1000); // 7 dias em milissegundos
    });
  });
});
