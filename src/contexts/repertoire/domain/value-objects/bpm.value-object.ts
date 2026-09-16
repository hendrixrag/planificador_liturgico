import { ValueObject } from '../../../../shared/domain/value-objects/value-object';
import { DomainError } from '../../../../shared/domain/errors/domain-error';

export class Bpm extends ValueObject<number> {
  constructor(value: number) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new DomainError(
        `BPM inválido: "${value}". Debe ser un entero positivo`,
      );
    }

    super(value);
  }
}
