import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { SongTitle } from './song-title.value-object';

describe('SongTitle (Value Object)', () => {
  it('crea un título válido', () => {
    const title = new SongTitle('Santo, Santo, Santo');
    expect(title.value).toBe('Santo, Santo, Santo');
  });

  it('recorta espacios al inicio y al final', () => {
    const title = new SongTitle('   Santo   ');
    expect(title.value).toBe('Santo');
  });

  it('lanza DomainError con menos de 3 caracteres', () => {
    expect(() => new SongTitle('ab')).toThrow(DomainError);
  });

  it('lanza DomainError con un string vacío o solo espacios', () => {
    expect(() => new SongTitle('   ')).toThrow(DomainError);
  });

  it('compara igualdad por valor (no por referencia)', () => {
    const a = new SongTitle('Santo');
    const b = new SongTitle('Santo');
    expect(a.equals(b)).toBe(true);
  });
});
