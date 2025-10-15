import { FastifyRequest, FastifyReply } from 'fastify';
import jwt from 'jsonwebtoken';
import RefreshTokenService from '../services/refreshToken';
import prisma from '../database/prisma';

class JWTs {
  private refreshTokenService: RefreshTokenService;

  constructor() {
    this.refreshTokenService = new RefreshTokenService(prisma);
  }

  async index(req: FastifyRequest, res: FastifyReply) {
    try {
      req.log.info('Generating token...');
      const user = Math.random().toString();
      const payload = { user: user, iat: Math.floor(Date.now() / 1000) };
      const secret = process.env.JWT_SECRET || 'your-secret-key';

      req.log.info({ user, payload }, 'User and payload created');

      // Generate access token (15 minutes)
      const accessToken = jwt.sign(payload, secret, { algorithm: 'HS256', expiresIn: '15m' });
      req.log.info('Access token generated');

      // Generate refresh token using the service
      const refreshToken = await this.refreshTokenService.generateRefreshToken(user);
      req.log.info('Refresh token generated');

      const response = {
        accessToken,
        refreshToken,
        expiresIn: '15m',
        tokenType: 'Bearer'
      };

      req.log.info({ response }, 'Sending response');
      return response;
    } catch (error) {
      req.log.error(error);
      return res.status(500).send({
        status: false,
        message: 'Error generating token',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}

export default JWTs;
