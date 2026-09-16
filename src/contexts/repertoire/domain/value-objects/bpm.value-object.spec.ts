import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { Bpm } from './bpm.value-object';

describe('Bpm (Value Object)', () => {
  it('crea un bpm válido', () => {
    const bpm = new Bpm(74);
    expect(bpm.value).toBe(74);
  });

  it('lanza DomainError con bpm cero o negativo', () => {
    expect(() => new Bpm(0)).toThrow(DomainError);
    expect(() => new Bpm(-5)).toThrow(DomainError);
  });

  it('lanza DomainError con bpm no entero', () => {
    expect(() => new Bpm(74.5)).toThrow(DomainError);
  });
});
