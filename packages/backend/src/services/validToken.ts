import { FastifyRequest, FastifyReply } from 'fastify';
import jwt from 'jsonwebtoken';

export default async function verifyToken(req: FastifyRequest, res: FastifyReply) {
  const bearerHeader = req.headers['authorization'];
  if (bearerHeader !== undefined) {
    const token = bearerHeader.replace(/(\w+\s)/, '');
    const decode = jwt.decode(token);
    let key = '';
    if (typeof decode === 'object' && decode !== null) {
      const now = Math.floor(Date.now() / 1000);
      const iat = decode.iat || 0;
      const exp = Math.floor(iat) + (1440 * 120);
      if (now > exp) {
        return res.status(401).send({ status: false, message: 'Token expired' });
      }
      key = decode.user;
    } else {
      key = 'invalid';
    }
    jwt.verify(token, key, { algorithms: ['HS256'] }, (err) => {
      if (err) {
        return res.status(401).send({ status: false, message: err.message });
      } else {
        // Continue to next handler
      }
    });
  } else {
    return res.status(403).send({ status: false, message: 'Invalid token access' });
  }
}