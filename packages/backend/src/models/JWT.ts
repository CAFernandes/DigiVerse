import { FastifyRequest, FastifyReply } from 'fastify';
import jwt from 'jsonwebtoken';

class JWTs {
  async index(req: FastifyRequest, res: FastifyReply) {
    const user = Math.random().toString();
    const payload = { user: user, iat: Math.floor(Date.now() / 1000) };
    const secret = process.env.JWT_SECRET || 'your-secret-key';

    // Generate access token (15 minutes)
    const accessToken = jwt.sign(payload, secret, { algorithm: 'HS256', expiresIn: '15m' });

    // Generate refresh token using the service
    const refreshToken = await req.server.refreshTokenService.generateRefreshToken(user);

    return res.send({
      accessToken,
      refreshToken,
      expiresIn: '15m',
      tokenType: 'Bearer'
    });
  }
}

export default JWTs;
