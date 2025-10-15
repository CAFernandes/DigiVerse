"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = handleError;
const zod_1 = require("zod");
const AppError_1 = require("./AppError");
/**
 * Handler centralizado de erros para Fastify
 */
function handleError(error, reply) {
    // Erros customizados da aplicação
    if (error instanceof AppError_1.AppError) {
        const response = Object.assign(Object.assign({ status: false, message: error.message, code: error.code }, (error.details && { details: error.details })), (process.env.NODE_ENV === 'development' && {
            stack: error.stack,
            operational: error.isOperational
        }));
        return reply.status(error.statusCode).send(response);
    }
    // Erros de validação do Zod
    if (error instanceof zod_1.ZodError) {
        const response = Object.assign({ status: false, message: 'Erro de validação', code: AppError_1.ErrorCode.VALIDATION_ERROR, errors: error.issues.map(issue => ({
                field: issue.path.join('.'),
                message: issue.message,
                code: issue.code,
            })) }, (process.env.NODE_ENV === 'development' && {
            stack: error.stack
        }));
        return reply.status(400).send(response);
    }
    // Erros do Prisma
    if ((error === null || error === void 0 ? void 0 : error.name) === 'PrismaClientKnownRequestError') {
        return handlePrismaError(error, reply);
    }
    // Erros do Prisma de validação
    if ((error === null || error === void 0 ? void 0 : error.name) === 'PrismaClientValidationError') {
        const response = Object.assign({ status: false, message: 'Erro de validação de dados', code: AppError_1.ErrorCode.VALIDATION_ERROR, details: 'Os dados fornecidos não atendem aos requisitos do banco de dados' }, (process.env.NODE_ENV === 'development' && {
            originalError: error.message,
            stack: error.stack
        }));
        return reply.status(400).send(response);
    }
    // Erros de conexão do Prisma
    if ((error === null || error === void 0 ? void 0 : error.name) === 'PrismaClientInitializationError' ||
        (error === null || error === void 0 ? void 0 : error.name) === 'PrismaClientRustPanicError') {
        const response = Object.assign({ status: false, message: 'Erro interno do servidor', code: AppError_1.ErrorCode.CONNECTION_ERROR, details: 'Problema de conexão com o banco de dados' }, (process.env.NODE_ENV === 'development' && {
            originalError: error.message,
            stack: error.stack
        }));
        return reply.status(503).send(response);
    }
    // Erros do JWT
    if ((error === null || error === void 0 ? void 0 : error.name) === 'JsonWebTokenError') {
        const response = Object.assign({ status: false, message: 'Token inválido', code: AppError_1.ErrorCode.UNAUTHORIZED }, (process.env.NODE_ENV === 'development' && {
            originalError: error.message,
            stack: error.stack
        }));
        return reply.status(401).send(response);
    }
    if ((error === null || error === void 0 ? void 0 : error.name) === 'TokenExpiredError') {
        const response = Object.assign({ status: false, message: 'Token expirado', code: AppError_1.ErrorCode.TOKEN_EXPIRED }, (process.env.NODE_ENV === 'development' && {
            originalError: error.message,
            stack: error.stack
        }));
        return reply.status(401).send(response);
    }
    // Erro genérico não tratado
    console.error('Erro não tratado:', error);
    const response = Object.assign({ status: false, message: process.env.NODE_ENV === 'production'
            ? 'Erro interno do servidor'
            : error.message || 'Erro interno do servidor', code: AppError_1.ErrorCode.INTERNAL_ERROR }, (process.env.NODE_ENV === 'development' && {
        stack: error.stack,
        name: error.name
    }));
    return reply.status(500).send(response);
}
/**
 * Handler específico para erros do Prisma
 */
function handlePrismaError(error, reply) {
    const prismaCode = error.code;
    let message = 'Erro no banco de dados';
    let statusCode = 500;
    let code = AppError_1.ErrorCode.DATABASE_ERROR;
    switch (prismaCode) {
        case 'P2002': // Unique constraint violation
            message = 'Já existe um registro com estes dados';
            statusCode = 409;
            code = AppError_1.ErrorCode.ALREADY_EXISTS;
            break;
        case 'P2025': // Record not found
            message = 'Registro não encontrado';
            statusCode = 404;
            code = AppError_1.ErrorCode.NOT_FOUND;
            break;
        case 'P2003': // Foreign key constraint violation
            message = 'Violação de restrição de chave estrangeira';
            statusCode = 400;
            code = AppError_1.ErrorCode.CONSTRAINT_VIOLATION;
            break;
        case 'P2014': // Invalid data
            message = 'Dados inválidos fornecidos';
            statusCode = 400;
            code = AppError_1.ErrorCode.VALIDATION_ERROR;
            break;
        case 'P2028': // Transaction API error
            message = 'Erro na transação do banco de dados';
            statusCode = 500;
            code = AppError_1.ErrorCode.DATABASE_ERROR;
            break;
        default:
            message = 'Erro interno do banco de dados';
            statusCode = 500;
            code = AppError_1.ErrorCode.DATABASE_ERROR;
    }
    const response = Object.assign({ status: false, message,
        code, details: {
            prismaCode,
            meta: error.meta
        } }, (process.env.NODE_ENV === 'development' && {
        originalError: error.message,
        stack: error.stack
    }));
    return reply.status(statusCode).send(response);
}
