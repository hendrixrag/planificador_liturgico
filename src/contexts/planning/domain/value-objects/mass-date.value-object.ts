import { ValueObject } from '../../../../shared/domain/value-objects/value-object';
import { DomainError } from '../../../../shared/domain/errors/domain-error';

/**
 * Fecha de la misa para la que se arma el cancionero.
 * Invariante: debe ser una fecha en formato ISO `YYYY-MM-DD`.
 */
export class MassDate extends ValueObject<string> {
  constructor(value: string) {
    const trimmed = value.trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      throw new DomainError(
        `Fecha de misa inválida: "${value}". Formato esperado: YYYY-MM-DD`,
      );
    }

    super(trimmed);
  }
}
