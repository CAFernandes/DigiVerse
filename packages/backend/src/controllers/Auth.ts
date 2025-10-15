import { FastifyRequest, FastifyReply } from 'fastify';
import RefreshTokenService from '../services/refreshToken';
import prisma from '../database/prisma';
import { AppError, ErrorCode, UnauthorizedError, ValidationError } from '../errors/AppError';

class AuthController {
  private refreshTokenService: RefreshTokenService;

  constructor() {
    this.refreshTokenService = new RefreshTokenService(prisma);
  }

  /**
   * Generate new access and refresh tokens
   * This is a simplified login - in production you'd verify user credentials
   */
  async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      // In a real application, you would:
      // 1. Validate username/password
      // 2. Get user from database
      // 3. Verify credentials
      // For now, we generate a random user ID (maintaining compatibility with existing system)

      const userId = String(Math.random());

      // Generate both tokens
      const accessToken = await this.generateAccessToken(userId, request);
      const refreshToken = await this.refreshTokenService.generateRefreshToken(userId);

      return reply.status(200).send({
        status: true,
        message: 'Login realizado com sucesso',
        data: {
          accessToken,
          refreshToken,
          expiresIn: '15m',
          refreshExpiresIn: '7d'
        }
      });
    } catch (error) {
      throw new AppError('Erro ao realizar login', ErrorCode.INTERNAL_ERROR, 500);
    }
  }

  /**
   * Refresh access token using refresh token
   */
  async refresh(
    request: FastifyRequest<{
      Body: { refreshToken: string };
    }>,
    reply: FastifyReply
  ) {
    try {
      const { refreshToken } = request.body;

      if (!refreshToken) {
        throw new ValidationError('Refresh token não fornecido');
      }

      // Validate and generate new tokens
      const tokens = await this.refreshTokenService.refreshTokens(refreshToken);

      if (!tokens) {
        throw new UnauthorizedError('Refresh token inválido ou expirado');
      }

      return reply.status(200).send({
        status: true,
        message: 'Token renovado com sucesso',
        data: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.newRefreshToken,
          expiresIn: '15m',
          refreshExpiresIn: '7d'
        }
      });
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Erro ao renovar token', ErrorCode.INTERNAL_ERROR, 500);
    }
  }

  /**
   * Logout - revoke refresh token
   */
  async logout(
    request: FastifyRequest<{
      Body: { refreshToken: string };
    }>,
    reply: FastifyReply
  ) {
    try {
      const { refreshToken } = request.body;

      if (!refreshToken) {
        throw new ValidationError('Refresh token não fornecido');
      }

      const revoked = await this.refreshTokenService.revokeRefreshToken(refreshToken);

      if (!revoked) {
        throw new AppError('Erro ao revogar token', ErrorCode.INTERNAL_ERROR, 500);
      }

      return reply.status(200).send({
        status: true,
        message: 'Logout realizado com sucesso'
      });
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Erro ao realizar logout', ErrorCode.INTERNAL_ERROR, 500);
    }
  }

  /**
   * Logout from all devices - revoke all refresh tokens for user
   */
  async logoutAll(
    request: FastifyRequest<{
      Body: { userId: string };
    }>,
    reply: FastifyReply
  ) {
    try {
      const { userId } = request.body;

      if (!userId) {
        throw new ValidationError('User ID não fornecido');
      }

      const count = await this.refreshTokenService.revokeAllUserTokens(userId);

      return reply.status(200).send({
        status: true,
        message: `Logout realizado em ${count} dispositivo(s)`,
        data: {
          revokedTokens: count
        }
      });
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Erro ao realizar logout em todos os dispositivos', ErrorCode.INTERNAL_ERROR, 500);
    }
  }

  /**
   * Generate access token (JWT)
   * Uses Fastify JWT plugin
   */
  private async generateAccessToken(userId: string, request: FastifyRequest): Promise<string> {
    return request.server.jwt.sign({ user: userId }, { expiresIn: '15m' });
  }
}

export default AuthController;
