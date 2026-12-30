import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';

export class LiturgicalOrderViolationError extends DomainError {
  readonly details: {
    previousCategory: LiturgicalCategory;
    currentCategory: LiturgicalCategory;
  };

  constructor(
    previousCategory: LiturgicalCategory,
    currentCategory: LiturgicalCategory,
  ) {
    super(
      'El orden de los cantos no respeta la secuencia litúrgica de la misa.',
      'LITURGICAL_ORDER_VIOLATION',
    );
    this.details = { previousCategory, currentCategory };
  }
}

export class SongsNotFoundError extends DomainError {
  readonly details: { missingSongIds: number[] };

  constructor(missingSongIds: number[]) {
    super('Hay canciones inexistentes en el cancionero.', 'SONGS_NOT_FOUND');
    this.details = { missingSongIds };
  }
}
