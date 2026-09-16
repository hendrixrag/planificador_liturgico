import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { SongId } from './song-id.value-object';

describe('SongId (Value Object)', () => {
  it('crea un id válido', () => {
    const id = new SongId(1);
    expect(id.value).toBe(1);
  });

  it('lanza DomainError con id cero o negativo', () => {
    expect(() => new SongId(0)).toThrow(DomainError);
    expect(() => new SongId(-1)).toThrow(DomainError);
  });

  it('lanza DomainError con id no entero', () => {
    expect(() => new SongId(1.5)).toThrow(DomainError);
  });
});
