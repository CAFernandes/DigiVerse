import path from 'path';
import fastify from 'fastify';
import fastifyCors from '@fastify/cors';
import fastifyHelmet from '@fastify/helmet';
import fastifyJwt from '@fastify/jwt';
import * as dotenv from "dotenv";
import Digimon from './Routes/Digimon';
import Level from './Routes/Level';
import Index from './Routes/Index';
import validationPlugin from './plugins/validation';
import { handleError } from './errors/errorHandler';

dotenv.config();

const app = fastify({
  logger: true
});

// Register plugins
app.register(fastifyHelmet);
app.register(fastifyCors);
app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET || 'your-secret-key'
});
app.register(validationPlugin);

// Global error handler
app.setErrorHandler((error, request, reply) => {
  return handleError(error, reply);
});

// Static files
app.register(import('@fastify/static'), {
  root: path.resolve(__dirname, '..', '..', 'images'),
  prefix: '/images/',
});

// Register routes
app.register(Digimon);
app.register(Level);
app.register(Index);

// Start server
const start = async () => {
  try {
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3333;
    await app.listen({ port, host: '0.0.0.0' });
    console.log(`${process.env.URL_APP}${process.env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();