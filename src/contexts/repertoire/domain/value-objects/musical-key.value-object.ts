import { ValueObject } from '../../../../shared/domain/value-objects/value-object';
import { DomainError } from '../../../../shared/domain/errors/domain-error';

/**
 * Tonalidades musicales válidas para el cancionero.
 * Es conocimiento del dominio: solo existen estas tonalidades.
 */
export const MUSICAL_KEYS = [
  'C',
  'G',
  'D',
  'A',
  'E',
  'F#',
  'C#',
  'G#',
  'A#',
  'F',
  'Bb',
  'Eb',
  'Ab',
  'Db',
  'Gb',
  'B',
  'Cb',
  'Am',
  'Em',
  'Bm',
  'F#m',
  'C#m',
  'G#m',
  'D#m',
  'A#m',
  'Fm',
  'Bbm',
  'Ebm',
  'Abm',
  'Dbm',
  'Gbm',
  'Cm',
  'Gm',
  'Dm',
] as const;

export type MusicalKeyValue = (typeof MUSICAL_KEYS)[number];

export class MusicalKey extends ValueObject<MusicalKeyValue> {
  constructor(value: string) {
    const normalized = value.trim();

    if (!MUSICAL_KEYS.includes(normalized as MusicalKeyValue)) {
      throw new DomainError(`Tonalidad inválida: "${value}"`);
    }

    super(normalized as MusicalKeyValue);
  }
}
