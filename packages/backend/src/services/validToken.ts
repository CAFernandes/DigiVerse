import { FastifyRequest, FastifyReply } from 'fastify';
import jwt from 'jsonwebtoken';

export default async function verifyToken(req: FastifyRequest, res: FastifyReply) {
  const bearerHeader = req.headers['authorization'];
  if (!bearerHeader) {
    return res.status(403).send({ status: false, message: 'Invalid token access' });
  }

  // Extract token from "Bearer <token>" format
  const token = bearerHeader.split(' ')[1];
  const secret = process.env.JWT_SECRET || 'your-secret-key';

  if (!token) {
    return res.status(401).send({ status: false, message: 'Token not provided' });
  }

  try {
    const decoded = await new Promise((resolve, reject) => {
      jwt.verify(token, secret, { algorithms: ['HS256'] }, (err, decoded) => {
        if (err) reject(err);
        else resolve(decoded);
      });
    });
    req.log.info({ decoded }, 'Token verified successfully');
  } catch (err: any) {
    req.log.error({ err, token: token.substring(0, 20) + '...' }, 'Token verification failed');
    return res.status(401).send({ status: false, message: err.message });
  }
}
