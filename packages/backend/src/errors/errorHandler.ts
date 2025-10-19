import { FastifyReply } from 'fastify';
import { ZodError } from 'zod';
import { AppError, ErrorCode } from './AppError';

/**
 * Handler centralizado de erros para Fastify
 */
export function handleError(error: any, reply: FastifyReply) {
  // Erros customizados da aplicação
  if (error instanceof AppError) {
    const response = {
      status: false,
      message: error.message,
      code: error.code,
      ...(error.details && { details: error.details }),
      ...(process.env.NODE_ENV === 'development' && {
        stack: error.stack,
        operational: error.isOperational
      })
    };

    return reply.status(error.statusCode).send(response);
  }

  // Erros de validação do Zod
  if (error instanceof ZodError) {
    const response = {
      status: false,
      message: 'Erro de validação',
      code: ErrorCode.VALIDATION_ERROR,
      errors: error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
        code: issue.code
      })),
      ...(process.env.NODE_ENV === 'development' && {
        stack: error.stack
      })
    };

    return reply.status(400).send(response);
  }

  // Erros do Prisma
  if (error?.name === 'PrismaClientKnownRequestError') {
    return handlePrismaError(error, reply);
  }

  // Erros do Prisma de validação
  if (error?.name === 'PrismaClientValidationError') {
    const response = {
      status: false,
      message: 'Erro de validação de dados',
      code: ErrorCode.VALIDATION_ERROR,
      details: 'Os dados fornecidos não atendem aos requisitos do banco de dados',
      ...(process.env.NODE_ENV === 'development' && {
        originalError: error.message,
        stack: error.stack
      })
    };

    return reply.status(400).send(response);
  }

  // Erros de conexão do Prisma
  if (
    error?.name === 'PrismaClientInitializationError' ||
    error?.name === 'PrismaClientRustPanicError'
  ) {
    const response = {
      status: false,
      message: 'Erro interno do servidor',
      code: ErrorCode.CONNECTION_ERROR,
      details: 'Problema de conexão com o banco de dados',
      ...(process.env.NODE_ENV === 'development' && {
        originalError: error.message,
        stack: error.stack
      })
    };

    return reply.status(503).send(response);
  }

  // Erros do JWT
  if (error?.name === 'JsonWebTokenError') {
    const response = {
      status: false,
      message: 'Token inválido',
      code: ErrorCode.UNAUTHORIZED,
      ...(process.env.NODE_ENV === 'development' && {
        originalError: error.message,
        stack: error.stack
      })
    };

    return reply.status(401).send(response);
  }

  if (error?.name === 'TokenExpiredError') {
    const response = {
      status: false,
      message: 'Token expirado',
      code: ErrorCode.TOKEN_EXPIRED,
      ...(process.env.NODE_ENV === 'development' && {
        originalError: error.message,
        stack: error.stack
      })
    };

    return reply.status(401).send(response);
  }

  // Erros de rate limit
  if (error?.statusCode === 429 || error?.code === 'FST_ERR_RATE_LIMIT') {
    const response = {
      status: false,
      message: error.message || 'Muitas requisições. Tente novamente em alguns segundos.',
      code: 'RATE_LIMIT_EXCEEDED',
      retryAfter: error.retryAfter || 60,
      ...(process.env.NODE_ENV === 'development' && {
        stack: error.stack
      })
    };

    return reply.status(429).send(response);
  }

  // Erro genérico não tratado
  console.error('Erro não tratado:', error);

  const response = {
    status: false,
    message:
      process.env.NODE_ENV === 'production'
        ? 'Erro interno do servidor'
        : error.message || 'Erro interno do servidor',
    code: ErrorCode.INTERNAL_ERROR,
    ...(process.env.NODE_ENV === 'development' && {
      stack: error.stack,
      name: error.name
    })
  };

  return reply.status(500).send(response);
}

/**
 * Handler específico para erros do Prisma
 */
function handlePrismaError(error: any, reply: FastifyReply) {
  const prismaCode = error.code;

  let message = 'Erro no banco de dados';
  let statusCode = 500;
  let code = ErrorCode.DATABASE_ERROR;

  switch (prismaCode) {
    case 'P2002': // Unique constraint violation
      message = 'Já existe um registro com estes dados';
      statusCode = 409;
      code = ErrorCode.ALREADY_EXISTS;
      break;

    case 'P2025': // Record not found
      message = 'Registro não encontrado';
      statusCode = 404;
      code = ErrorCode.NOT_FOUND;
      break;

    case 'P2003': // Foreign key constraint violation
      message = 'Violação de restrição de chave estrangeira';
      statusCode = 400;
      code = ErrorCode.CONSTRAINT_VIOLATION;
      break;

    case 'P2014': // Invalid data
      message = 'Dados inválidos fornecidos';
      statusCode = 400;
      code = ErrorCode.VALIDATION_ERROR;
      break;

    case 'P2028': // Transaction API error
      message = 'Erro na transação do banco de dados';
      statusCode = 500;
      code = ErrorCode.DATABASE_ERROR;
      break;

    default:
      message = 'Erro interno do banco de dados';
      statusCode = 500;
      code = ErrorCode.DATABASE_ERROR;
  }

  const response = {
    status: false,
    message,
    code,
    details: {
      prismaCode,
      meta: error.meta
    },
    ...(process.env.NODE_ENV === 'development' && {
      originalError: error.message,
      stack: error.stack
    })
  };

  return reply.status(statusCode).send(response);
}
