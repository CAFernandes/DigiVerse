import { FastifyRequest, FastifyReply } from 'fastify';
import jwt from 'jsonwebtoken';

class JWTs {
  async index(req: FastifyRequest, res: FastifyReply) {
    const user = Math.random().toString();
    const payload = { user: user, iat: Math.floor(Date.now() / 1000) };
    const token = jwt.sign(payload, user, { algorithm: 'HS256', expiresIn: '1h' });
    return res.send({ token });
  }
}

export default JWTs;