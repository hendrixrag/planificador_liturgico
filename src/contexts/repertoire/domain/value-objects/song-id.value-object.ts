import { ValueObject } from '../../../../shared/domain/value-objects/value-object';
import { DomainError } from '../../../../shared/domain/errors/domain-error';

export class SongId extends ValueObject<number> {
  constructor(value: number) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new DomainError(`ID de canto inválido: "${value}"`);
    }

    super(value);
  }
}
