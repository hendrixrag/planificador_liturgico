import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { MusicalKey } from './musical-key.value-object';

describe('MusicalKey (Value Object)', () => {
  it('crea una tonalidad mayor válida', () => {
    const key = new MusicalKey('C');
    expect(key.value).toBe('C');
  });

  it('crea una tonalidad menor válida', () => {
    const key = new MusicalKey('Am');
    expect(key.value).toBe('Am');
  });

  it('recorta espacios antes de validar', () => {
    const key = new MusicalKey('  G  ');
    expect(key.value).toBe('G');
  });

  it('lanza DomainError con una tonalidad inexistente', () => {
    expect(() => new MusicalKey('H#')).toThrow(DomainError);
  });
});
