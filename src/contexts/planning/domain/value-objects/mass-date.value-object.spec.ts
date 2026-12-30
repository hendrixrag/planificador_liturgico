import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { ValueObject } from '../../../../shared/domain/value-objects/value-object';
import { MassDate } from './mass-date.value-object';

describe('MassDate (Value Object)', () => {
  it('acepta una fecha válida en formato YYYY-MM-DD', () => {
    const date = new MassDate('2026-03-15');

    expect(date).toBeInstanceOf(ValueObject);
    expect(date.value).toBe('2026-03-15');
  });

  it('recorta espacios al inicio y al final', () => {
    const date = new MassDate('  2026-03-15  ');

    expect(date.value).toBe('2026-03-15');
  });

  it('lanza DomainError con un formato inválido', () => {
    expect(() => new MassDate('15/03/2026')).toThrow(DomainError);
  });

  it('lanza DomainError con una fecha incompleta', () => {
    expect(() => new MassDate('2026-03')).toThrow(DomainError);
  });
});
