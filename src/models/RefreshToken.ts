import { PrismaClient, RefreshToken as PrismaRefreshToken } from '@prisma/client';

class RefreshTokenModel {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async create(data: {
    token: string;
    userId: string;
    expiresAt: Date;
  }): Promise<PrismaRefreshToken> {
    return this.prisma.refreshToken.create({
      data
    });
  }

  async findByToken(token: string): Promise<PrismaRefreshToken | null> {
    return this.prisma.refreshToken.findUnique({
      where: { token }
    });
  }

  async findByUserId(userId: string): Promise<PrismaRefreshToken[]> {
    return this.prisma.refreshToken.findMany({
      where: { userId, revokedAt: null },
      orderBy: { createdAt: 'desc' }
    });
  }

  async revoke(token: string): Promise<PrismaRefreshToken | null> {
    return this.prisma.refreshToken.update({
      where: { token },
      data: { revokedAt: new Date() }
    });
  }

  async revokeAllByUserId(userId: string): Promise<number> {
    const result = await this.prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() }
    });
    return result.count;
  }

  async deleteExpired(): Promise<number> {
    const result = await this.prisma.refreshToken.deleteMany({
      where: {
        OR: [
          { expiresAt: { lt: new Date() } },
          { revokedAt: { not: null } }
        ]
      }
    });
    return result.count;
  }

  async isValid(token: string): Promise<boolean> {
    const refreshToken = await this.findByToken(token);
    if (!refreshToken) return false;

    // Check if token is expired or revoked
    const now = new Date();
    return refreshToken.expiresAt > now && refreshToken.revokedAt === null;
  }
}

export default RefreshTokenModel;