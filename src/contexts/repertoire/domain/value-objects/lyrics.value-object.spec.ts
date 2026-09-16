import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { Lyrics } from './lyrics.value-object';

describe('Lyrics (Value Object)', () => {
  it('crea una letra válida', () => {
    const lyrics = new Lyrics('Santo, Santo, Santo es el Señor del universo...');
    expect(lyrics.value).toBe('Santo, Santo, Santo es el Señor del universo...');
  });

  it('recorta espacios al inicio y al final', () => {
    const lyrics = new Lyrics('   Señor ten piedad   ');
    expect(lyrics.value).toBe('Señor ten piedad');
  });

  it('lanza DomainError con menos de 10 caracteres', () => {
    expect(() => new Lyrics('corta')).toThrow(DomainError);
  });
});
