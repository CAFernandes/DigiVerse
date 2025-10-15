"use strict";
/**
 * Classes de erro customizadas para tratamento centralizado
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidOperationError = exports.BusinessRuleViolationError = exports.ExternalServiceError = exports.InternalError = exports.ConstraintViolationError = exports.ConnectionError = exports.DatabaseError = exports.ResourceConflictError = exports.AlreadyExistsError = exports.NotFoundError = exports.TokenExpiredError = exports.ForbiddenError = exports.UnauthorizedError = exports.InvalidInputError = exports.ValidationError = exports.AppError = exports.ErrorCode = void 0;
var ErrorCode;
(function (ErrorCode) {
    // Erros de validação
    ErrorCode["VALIDATION_ERROR"] = "VALIDATION_ERROR";
    ErrorCode["INVALID_INPUT"] = "INVALID_INPUT";
    // Erros de autenticação/autorização
    ErrorCode["UNAUTHORIZED"] = "UNAUTHORIZED";
    ErrorCode["FORBIDDEN"] = "FORBIDDEN";
    ErrorCode["TOKEN_EXPIRED"] = "TOKEN_EXPIRED";
    // Erros de recursos
    ErrorCode["NOT_FOUND"] = "NOT_FOUND";
    ErrorCode["ALREADY_EXISTS"] = "ALREADY_EXISTS";
    ErrorCode["RESOURCE_CONFLICT"] = "RESOURCE_CONFLICT";
    // Erros de banco de dados
    ErrorCode["DATABASE_ERROR"] = "DATABASE_ERROR";
    ErrorCode["CONNECTION_ERROR"] = "CONNECTION_ERROR";
    ErrorCode["CONSTRAINT_VIOLATION"] = "CONSTRAINT_VIOLATION";
    // Erros internos
    ErrorCode["INTERNAL_ERROR"] = "INTERNAL_ERROR";
    ErrorCode["EXTERNAL_SERVICE_ERROR"] = "EXTERNAL_SERVICE_ERROR";
    // Erros de negócio
    ErrorCode["BUSINESS_RULE_VIOLATION"] = "BUSINESS_RULE_VIOLATION";
    ErrorCode["INVALID_OPERATION"] = "INVALID_OPERATION";
})(ErrorCode || (exports.ErrorCode = ErrorCode = {}));
class AppError extends Error {
    constructor(message, code, statusCode = 500, isOperational = true, details) {
        super(message);
        this.code = code;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.details = details;
        // Mantém o stack trace correto
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
// Erros de validação
class ValidationError extends AppError {
    constructor(message, details) {
        super(message, ErrorCode.VALIDATION_ERROR, 400, true, details);
    }
}
exports.ValidationError = ValidationError;
class InvalidInputError extends AppError {
    constructor(message, details) {
        super(message, ErrorCode.INVALID_INPUT, 400, true, details);
    }
}
exports.InvalidInputError = InvalidInputError;
// Erros de autenticação/autorização
class UnauthorizedError extends AppError {
    constructor(message = 'Acesso não autorizado') {
        super(message, ErrorCode.UNAUTHORIZED, 401, true);
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends AppError {
    constructor(message = 'Acesso proibido') {
        super(message, ErrorCode.FORBIDDEN, 403, true);
    }
}
exports.ForbiddenError = ForbiddenError;
class TokenExpiredError extends AppError {
    constructor(message = 'Token expirado') {
        super(message, ErrorCode.TOKEN_EXPIRED, 401, true);
    }
}
exports.TokenExpiredError = TokenExpiredError;
// Erros de recursos
class NotFoundError extends AppError {
    constructor(resource = 'Recurso') {
        super(`${resource} não encontrado`, ErrorCode.NOT_FOUND, 404, true);
    }
}
exports.NotFoundError = NotFoundError;
class AlreadyExistsError extends AppError {
    constructor(resource = 'Recurso') {
        super(`${resource} já existe`, ErrorCode.ALREADY_EXISTS, 409, true);
    }
}
exports.AlreadyExistsError = AlreadyExistsError;
class ResourceConflictError extends AppError {
    constructor(message) {
        super(message, ErrorCode.RESOURCE_CONFLICT, 409, true);
    }
}
exports.ResourceConflictError = ResourceConflictError;
// Erros de banco de dados
class DatabaseError extends AppError {
    constructor(message, details) {
        super(message, ErrorCode.DATABASE_ERROR, 500, false, details);
    }
}
exports.DatabaseError = DatabaseError;
class ConnectionError extends AppError {
    constructor(message = 'Erro de conexão com o banco de dados') {
        super(message, ErrorCode.CONNECTION_ERROR, 503, false);
    }
}
exports.ConnectionError = ConnectionError;
class ConstraintViolationError extends AppError {
    constructor(message, details) {
        super(message, ErrorCode.CONSTRAINT_VIOLATION, 400, true, details);
    }
}
exports.ConstraintViolationError = ConstraintViolationError;
// Erros internos
class InternalError extends AppError {
    constructor(message = 'Erro interno do servidor', details) {
        super(message, ErrorCode.INTERNAL_ERROR, 500, false, details);
    }
}
exports.InternalError = InternalError;
class ExternalServiceError extends AppError {
    constructor(service, details) {
        super(`Erro no serviço externo: ${service}`, ErrorCode.EXTERNAL_SERVICE_ERROR, 502, false, details);
    }
}
exports.ExternalServiceError = ExternalServiceError;
// Erros de negócio
class BusinessRuleViolationError extends AppError {
    constructor(message, details) {
        super(message, ErrorCode.BUSINESS_RULE_VIOLATION, 400, true, details);
    }
}
exports.BusinessRuleViolationError = BusinessRuleViolationError;
class InvalidOperationError extends AppError {
    constructor(message, details) {
        super(message, ErrorCode.INVALID_OPERATION, 400, true, details);
    }
}
exports.InvalidOperationError = InvalidOperationError;
