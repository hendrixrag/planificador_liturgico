import { Song } from '../../domain/entities/song';
import { Bpm } from '../../domain/value-objects/bpm.value-object';
import { Lyrics } from '../../domain/value-objects/lyrics.value-object';
import { MusicalKey } from '../../domain/value-objects/musical-key.value-object';
import { SongTitle } from '../../domain/value-objects/song-title.value-object';
import { SongEntity } from './song.entity';

/**
 * Traduce entre el agregado de dominio (`Song`) y la entidad de persistencia
 * (`SongEntity`). Es la única pieza que conoce ambos mundos, para que ni el
 * dominio ni los casos de uso sepan nada de TypeORM.
 */
export class SongMapper {
  static toEntity(song: Song): SongEntity {
    const entity = new SongEntity();

    if (song.id) {
      entity.id = song.id.value;
    }
    entity.title = song.title.value;
    entity.lyrics = song.lyrics.value;
    entity.key = song.key.value;
    entity.bpm = song.bpm ? song.bpm.value : null;
    entity.category = [...song.category];
    entity.liturgicalSeason = [...song.liturgicalSeason];
    entity.isActive = song.isActive;

    return entity;
  }

  static toDomain(entity: SongEntity): Song {
    return Song.hydrate(entity.id, {
      title: new SongTitle(entity.title),
      lyrics: new Lyrics(entity.lyrics),
      key: new MusicalKey(entity.key),
      bpm: entity.bpm != null ? new Bpm(entity.bpm) : null,
      category: entity.category,
      liturgicalSeason: entity.liturgicalSeason,
      isActive: entity.isActive,
    });
  }
}
