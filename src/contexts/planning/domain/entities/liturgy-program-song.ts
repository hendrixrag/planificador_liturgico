import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';

/**
 * Una entrada del cancionero: qué canto (referenciado por id) se usa en qué
 * momento litúrgico. Es un objeto inmutable hijo del agregado `LiturgyProgram`.
 *
 * No guarda el canto completo (solo el `songId`): el canto vive en el contexto
 * Repertoire y aquí solo se referencia. El orden es la posición en la lista.
 */
export class LiturgyProgramSong {
  constructor(
    readonly songId: number,
    readonly category: LiturgicalCategory,
  ) {
    if (!Number.isInteger(songId) || songId <= 0) {
      throw new DomainError(
        `ID de canto inválido en el cancionero: "${songId}"`,
      );
    }
  }
}
