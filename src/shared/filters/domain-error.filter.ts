import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { DomainError } from '../domain/errors/domain-error';

type DomainErrorWithDetails = DomainError & {
  details?: Record<string, unknown>;
};

/**
 * Traduce cualquier error de dominio (`DomainError`) a una respuesta HTTP 400.
 *
 * Sin este filtro, una violación de invariante (p. ej. orden litúrgico) llegaría
 * al cliente como 500. Con él, el dominio puede lanzar errores de negocio y el
 * borde HTTP se encarga de mapearlos a un status correcto.
 */
@Catch(DomainError)
export class DomainErrorFilter implements ExceptionFilter {
  catch(exception: DomainErrorWithDetails, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const body: Record<string, unknown> = {
      statusCode: HttpStatus.BAD_REQUEST,
      message: exception.message,
      code: exception.code,
    };

    if (exception.details) {
      Object.assign(body, exception.details);
    }

    response.status(HttpStatus.BAD_REQUEST).json(body);
  }
}
