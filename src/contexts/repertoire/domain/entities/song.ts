import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgicalSeason } from '../../../../shared/domain/constants/liturgical-seasons.constant';
import { Bpm } from '../value-objects/bpm.value-object';
import { Lyrics } from '../value-objects/lyrics.value-object';
import { MusicalKey } from '../value-objects/musical-key.value-object';
import { SongId } from '../value-objects/song-id.value-object';
import { SongTitle } from '../value-objects/song-title.value-object';

export interface CreateSongProps {
  title: SongTitle;
  lyrics: Lyrics;
  key: MusicalKey;
  bpm?: Bpm | null;
  category: LiturgicalCategory[];
  liturgicalSeason: LiturgicalSeason[];
}

/** Proyección plana del agregado para la capa HTTP (sin Value Objects). */
export interface SongPrimitives {
  id: number | null;
  title: string;
  lyrics: string;
  key: string;
  bpm: number | null;
  category: LiturgicalCategory[];
  liturgicalSeason: LiturgicalSeason[];
  isActive: boolean;
}

/**
 * Agregado raíz del contexto Repertoire.
 * Es una ENTIDAD: tiene identidad (id) y puede mutar con métodos de negocio.
 * Compone Value Objects (no primitivos sueltos).
 */
export class Song {
  private constructor(
    readonly id: SongId | null,
    private _title: SongTitle,
    private _lyrics: Lyrics,
    private _key: MusicalKey,
    private _bpm: Bpm | null,
    private _category: LiturgicalCategory[],
    private _liturgicalSeason: LiturgicalSeason[],
    private _isActive: boolean,
  ) {}

  /** Crea un canto NUEVO (aún sin id de base de datos). */
  static create(props: CreateSongProps): Song {
    Song.validateCategories(props.category);
    Song.validateSeasons(props.liturgicalSeason);

    return new Song(
      null,
      props.title,
      props.lyrics,
      props.key,
      props.bpm ?? null,
      [...props.category],
      [...props.liturgicalSeason],
      true,
    );
  }

  /** Reconstruye un canto YA persistido (tiene id). */
  static hydrate(
    id: number,
    props: CreateSongProps & { isActive: boolean },
  ): Song {
    Song.validateCategories(props.category);
    Song.validateSeasons(props.liturgicalSeason);

    return new Song(
      new SongId(id),
      props.title,
      props.lyrics,
      props.key,
      props.bpm ?? null,
      [...props.category],
      [...props.liturgicalSeason],
      props.isActive,
    );
  }

  get title(): SongTitle {
    return this._title;
  }

  get lyrics(): Lyrics {
    return this._lyrics;
  }

  get key(): MusicalKey {
    return this._key;
  }

  get bpm(): Bpm | null {
    return this._bpm;
  }

  get category(): LiturgicalCategory[] {
    return [...this._category];
  }

  get liturgicalSeason(): LiturgicalSeason[] {
    return [...this._liturgicalSeason];
  }

  get isActive(): boolean {
    return this._isActive;
  }

  // Métodos de negocio con NOMBRE de intención, nunca setters crudos.
  changeTitle(title: SongTitle): void {
    this._title = title;
  }

  changeLyrics(lyrics: Lyrics): void {
    this._lyrics = lyrics;
  }

  changeKey(key: MusicalKey): void {
    this._key = key;
  }

  changeBpm(bpm: Bpm | null): void {
    this._bpm = bpm;
  }

  changeCategory(category: LiturgicalCategory[]): void {
    Song.validateCategories(category);
    this._category = [...category];
  }

  changeLiturgicalSeason(liturgicalSeason: LiturgicalSeason[]): void {
    Song.validateSeasons(liturgicalSeason);
    this._liturgicalSeason = [...liturgicalSeason];
  }

  deactivate(): void {
    if (!this._isActive) {
      throw new DomainError('El canto ya está inactivo');
    }
    this._isActive = false;
  }

  activate(): void {
    if (this._isActive) {
      throw new DomainError('El canto ya está activo');
    }
    this._isActive = true;
  }

  /** Convierte el agregado a primitivas para la salida HTTP / Swagger. */
  toPrimitives(): SongPrimitives {
    return {
      id: this.id?.value ?? null,
      title: this._title.value,
      lyrics: this._lyrics.value,
      key: this._key.value,
      bpm: this._bpm?.value ?? null,
      category: [...this._category],
      liturgicalSeason: [...this._liturgicalSeason],
      isActive: this._isActive,
    };
  }

  private static validateCategories(categories: LiturgicalCategory[]): void {
    if (!categories || categories.length === 0) {
      throw new DomainError(
        'El canto debe tener al menos una categoría litúrgica',
      );
    }

    const valid = Object.values(LiturgicalCategory);
    for (const category of categories) {
      if (!valid.includes(category)) {
        throw new DomainError(`Categoría litúrgica inválida: "${category}"`);
      }
    }
  }

  private static validateSeasons(seasons: LiturgicalSeason[]): void {
    if (!seasons || seasons.length === 0) {
      throw new DomainError('El canto debe tener al menos un tiempo litúrgico');
    }

    const valid = Object.values(LiturgicalSeason);
    for (const season of seasons) {
      if (!valid.includes(season)) {
        throw new DomainError(`Tiempo litúrgico inválido: "${season}"`);
      }
    }
  }
}
