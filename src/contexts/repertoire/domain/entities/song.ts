import { DomainError } from '../../../../shared/domain/errors/domain-error';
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
    private _isActive: boolean,
  ) {}

  /** Crea un canto NUEVO (aún sin id de base de datos). */
  static create(props: CreateSongProps): Song {
    return new Song(
      null,
      props.title,
      props.lyrics,
      props.key,
      props.bpm ?? null,
      true,
    );
  }

  /** Reconstruye un canto YA persistido (tiene id). */
  static hydrate(
    id: number,
    props: CreateSongProps & { isActive: boolean },
  ): Song {
    return new Song(
      new SongId(id),
      props.title,
      props.lyrics,
      props.key,
      props.bpm ?? null,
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
}
