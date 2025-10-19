import path from 'path';
import fastify from 'fastify';
import fastifyCors from '@fastify/cors';
import fastifyHelmet from '@fastify/helmet';
import fastifyJwt from '@fastify/jwt';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import fastifyRateLimit from '@fastify/rate-limit';
import * as dotenv from 'dotenv';
import Digimon from './Routes/Digimon';
import Level from './Routes/Level';
import Index from './Routes/Index';
import Auth from './Routes/Auth';
import Types from './Routes/Types';
import Attributes from './Routes/Attributes';
import EvolutionTypes from './Routes/EvolutionTypes';
import validationPlugin from './plugins/validation';
import cachePlugin from './plugins/cache';
import refreshTokenPlugin from './plugins/refreshToken';
import { handleError } from './errors/errorHandler';

dotenv.config();

// Pino logger configuration
const isDevelopment = process.env.NODE_ENV !== 'production';

const app = fastify({
  logger: {
    level: process.env.LOG_LEVEL || 'info',
    transport: isDevelopment
      ? {
          target: 'pino-pretty',
          options: {
            translateTime: 'HH:MM:ss Z',
            ignore: 'pid,hostname',
            colorize: true,
            singleLine: false
          }
        }
      : undefined,
    serializers: {
      req(request) {
        return {
          method: request.method,
          url: request.url,
          headers: {
            host: request.headers.host,
            'user-agent': request.headers['user-agent'],
            'content-type': request.headers['content-type']
          },
          remoteAddress: request.ip,
          remotePort: request.socket?.remotePort
        };
      },
      res(reply) {
        return {
          statusCode: reply.statusCode
        };
      }
    }
  }
});

// Register plugins
app.register(fastifyHelmet);
app.register(fastifyRateLimit, {
  max: 100, // 100 requests per window
  timeWindow: 60000, // 1 minute in milliseconds
  skipOnError: true,
  allowList: (req, _key) => {
    // Não aplicar rate limit para:
    // - Arquivos estáticos (imagens)
    // - Documentação Swagger
    // - Health check
    const path = req.url;
    return (
      path.startsWith('/images/') ||
      path.startsWith('/docs') ||
      path === '/docs' ||
      path === '/health' ||
      path === '/'
    );
  },
  keyGenerator: (req) => {
    return (
      req.ip ||
      (Array.isArray(req.headers['x-forwarded-for'])
        ? req.headers['x-forwarded-for'][0]
        : req.headers['x-forwarded-for']) ||
      'anonymous'
    );
  },
  errorResponseBuilder: (req, context) => {
    const retryAfter = Math.ceil(parseFloat(context.after));
    return {
      statusCode: 429,
      error: 'Too Many Requests',
      message: `Rate limit exceeded. Try again in ${retryAfter} seconds.`,
      retryAfter: retryAfter
    };
  }
});
app.register(fastifyCors);
app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET || 'your-secret-key'
});
app.register(validationPlugin);
app.register(cachePlugin);
app.register(refreshTokenPlugin);

// Swagger configuration
app.register(fastifySwagger, {
  openapi: {
    openapi: '3.0.0',
    info: {
      title: 'Digimon API',
      description: 'API REST para explorar o universo Digimon',
      version: '1.0.0',
      contact: {
        name: 'Caio Alberto Fernandes',
        email: 'caiofernandes.dev@gmail.com'
      }
    },
    servers: [
      {
        url: process.env.URL_APP || 'http://localhost:3000',
        description: 'Servidor de desenvolvimento'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  }
});

app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
  uiConfig: {
    docExpansion: 'full',
    deepLinking: false
  },
  staticCSP: true,
  transformStaticCSP: (header) => header
});

// Global error handler
app.setErrorHandler((error, request, reply) => {
  return handleError(error, reply);
});

// Static files
app.register(import('@fastify/static'), {
  root: path.resolve(__dirname, '..', '..', 'images'),
  prefix: '/images/'
});

// Register routes
app.register(Auth);
app.register(Digimon);
app.register(Level);
app.register(Types);
app.register(Attributes);
app.register(EvolutionTypes);
app.register(Index);

// Start server
const start = async () => {
  try {
    // Wait for all plugins to be ready
    await app.ready();

    const port = process.env.PORT ? parseInt(process.env.PORT) : 3333;
    await app.listen({ port, host: '0.0.0.0' });
    console.log(`${process.env.URL_APP}${process.env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
