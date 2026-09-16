import { ValueObject } from '../../../../shared/domain/value-objects/value-object';
import { DomainError } from '../../../../shared/domain/errors/domain-error';

export class SongTitle extends ValueObject<string> {
  constructor(value: string) {
    const trimmed = value.trim();

    if (trimmed.length < 3) {
      throw new DomainError('El título debe tener al menos 3 caracteres');
    }

    super(trimmed);
  }
}
