/**
 * Classes de erro customizadas para tratamento centralizado
 */

export enum ErrorCode {
  // Erros de validação
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INVALID_INPUT = 'INVALID_INPUT',

  // Erros de autenticação/autorização
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',

  // Erros de recursos
  NOT_FOUND = 'NOT_FOUND',
  ALREADY_EXISTS = 'ALREADY_EXISTS',
  RESOURCE_CONFLICT = 'RESOURCE_CONFLICT',

  // Erros de banco de dados
  DATABASE_ERROR = 'DATABASE_ERROR',
  CONNECTION_ERROR = 'CONNECTION_ERROR',
  CONSTRAINT_VIOLATION = 'CONSTRAINT_VIOLATION',

  // Erros internos
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  EXTERNAL_SERVICE_ERROR = 'EXTERNAL_SERVICE_ERROR',

  // Erros de negócio
  BUSINESS_RULE_VIOLATION = 'BUSINESS_RULE_VIOLATION',
  INVALID_OPERATION = 'INVALID_OPERATION'
}

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly details?: any;

  constructor(
    message: string,
    code: ErrorCode,
    statusCode: number = 500,
    isOperational: boolean = true,
    details?: any
  ) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.details = details;

    // Mantém o stack trace correto
    Error.captureStackTrace(this, this.constructor);
  }
}

// Erros de validação
export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super(message, ErrorCode.VALIDATION_ERROR, 400, true, details);
  }
}

export class InvalidInputError extends AppError {
  constructor(message: string, details?: any) {
    super(message, ErrorCode.INVALID_INPUT, 400, true, details);
  }
}

// Erros de autenticação/autorização
export class UnauthorizedError extends AppError {
  constructor(message: string = 'Acesso não autorizado') {
    super(message, ErrorCode.UNAUTHORIZED, 401, true);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Acesso proibido') {
    super(message, ErrorCode.FORBIDDEN, 403, true);
  }
}

export class TokenExpiredError extends AppError {
  constructor(message: string = 'Token expirado') {
    super(message, ErrorCode.TOKEN_EXPIRED, 401, true);
  }
}

// Erros de recursos
export class NotFoundError extends AppError {
  constructor(resource: string = 'Recurso') {
    super(`${resource} não encontrado`, ErrorCode.NOT_FOUND, 404, true);
  }
}

export class AlreadyExistsError extends AppError {
  constructor(resource: string = 'Recurso') {
    super(`${resource} já existe`, ErrorCode.ALREADY_EXISTS, 409, true);
  }
}

export class ResourceConflictError extends AppError {
  constructor(message: string) {
    super(message, ErrorCode.RESOURCE_CONFLICT, 409, true);
  }
}

// Erros de banco de dados
export class DatabaseError extends AppError {
  constructor(message: string, details?: any) {
    super(message, ErrorCode.DATABASE_ERROR, 500, false, details);
  }
}

export class ConnectionError extends AppError {
  constructor(message: string = 'Erro de conexão com o banco de dados') {
    super(message, ErrorCode.CONNECTION_ERROR, 503, false);
  }
}

export class ConstraintViolationError extends AppError {
  constructor(message: string, details?: any) {
    super(message, ErrorCode.CONSTRAINT_VIOLATION, 400, true, details);
  }
}

// Erros internos
export class InternalError extends AppError {
  constructor(message: string = 'Erro interno do servidor', details?: any) {
    super(message, ErrorCode.INTERNAL_ERROR, 500, false, details);
  }
}

export class ExternalServiceError extends AppError {
  constructor(service: string, details?: any) {
    super(
      `Erro no serviço externo: ${service}`,
      ErrorCode.EXTERNAL_SERVICE_ERROR,
      502,
      false,
      details
    );
  }
}

// Erros de negócio
export class BusinessRuleViolationError extends AppError {
  constructor(message: string, details?: any) {
    super(message, ErrorCode.BUSINESS_RULE_VIOLATION, 400, true, details);
  }
}

export class InvalidOperationError extends AppError {
  constructor(message: string, details?: any) {
    super(message, ErrorCode.INVALID_OPERATION, 400, true, details);
  }
}
