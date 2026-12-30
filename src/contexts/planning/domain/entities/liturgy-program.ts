import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { LITURGICAL_CATEGORIES } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { MassDate } from '../value-objects/mass-date.value-object';
import { LiturgyProgramSong } from './liturgy-program-song';
import { LiturgicalOrderViolationError } from '../errors/liturgy-program.errors';

export interface CreateLiturgyProgramProps {
  massDate: MassDate;
  songs: LiturgyProgramSong[];
}

/**
 * Agregado raíz del contexto Planning: un cancionero para una misa concreta.
 *
 * Invariantes:
 * 1. No puede estar vacío (siempre tiene al menos un canto).
 * 2. Los cantos deben respetar la secuencia litúrgica de la misa (el orden de
 *    `LITURGICAL_CATEGORIES`). Esta regla vivía en el service legacy y ahora es
 *    responsabilidad del dominio.
 */
export class LiturgyProgram {
  private constructor(
    readonly id: number | null,
    private _massDate: MassDate,
    private _songs: LiturgyProgramSong[],
  ) {}

  static create(props: CreateLiturgyProgramProps): LiturgyProgram {
    LiturgyProgram.validateSongs(props.songs);

    return new LiturgyProgram(null, props.massDate, [...props.songs]);
  }

  get massDate(): MassDate {
    return this._massDate;
  }

  get songs(): LiturgyProgramSong[] {
    return [...this._songs];
  }

  private static validateSongs(songs: LiturgyProgramSong[]): void {
    if (!songs || songs.length === 0) {
      throw new DomainError('El cancionero debe tener al menos un canto');
    }

    const categoryOrder = new Map(
      LITURGICAL_CATEGORIES.map((category, index) => [category, index]),
    );

    for (let index = 1; index < songs.length; index += 1) {
      const previous = songs[index - 1].category;
      const current = songs[index].category;

      const previousIndex = categoryOrder.get(previous);
      const currentIndex = categoryOrder.get(current);

      if (
        previousIndex !== undefined &&
        currentIndex !== undefined &&
        currentIndex < previousIndex
      ) {
        throw new LiturgicalOrderViolationError(previous, current);
      }
    }
  }
}
