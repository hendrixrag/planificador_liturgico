import { ValueObject } from '../../../../shared/domain/value-objects/value-object';
import { DomainError } from '../../../../shared/domain/errors/domain-error';

export class Lyrics extends ValueObject<string> {
  constructor(value: string) {
    const trimmed = value.trim();

    if (trimmed.length < 10) {
      throw new DomainError('La letra debe tener al menos 10 caracteres');
    }

    super(trimmed);
  }
}
