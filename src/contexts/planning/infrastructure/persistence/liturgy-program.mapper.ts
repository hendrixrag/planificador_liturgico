import { LiturgyProgram } from '../../domain/entities/liturgy-program';
import { LiturgyProgramReadModel } from '../../domain/read-models/liturgy-program.read-model';
import { SongMapper } from '../../../repertoire/infrastructure/persistence/song.mapper';
import { SongEntity } from '../../../repertoire/infrastructure/persistence/song.entity';
import { LiturgyProgramEntity } from './liturgy-program.entity';
import { LiturgyProgramSongEntity } from './liturgy-program-song.entity';

/**
 * Traduce entre el agregado de dominio (`LiturgyProgram`) y las entidades de
 * persistencia. Reutiliza el `SongMapper` de Repertoire para armar el canto
 * completo del read-model.
 */
export class LiturgyProgramMapper {
  static toEntity(
    program: LiturgyProgram,
    songMap: Map<number, SongEntity>,
  ): LiturgyProgramEntity {
    const entity = new LiturgyProgramEntity();

    if (program.id) {
      entity.id = program.id;
    }
    entity.massDate = program.massDate.value;
    entity.songs = program.songs.map((song, index) => {
      const songEntity = new LiturgyProgramSongEntity();
      songEntity.orderIndex = index + 1;
      songEntity.category = song.category;
      songEntity.songId = song.songId;
      songEntity.song = songMap.get(song.songId)!;
      return songEntity;
    });

    return entity;
  }

  static toReadModel(entity: LiturgyProgramEntity): LiturgyProgramReadModel {
    const sorted = [...entity.songs].sort(
      (a, b) => a.orderIndex - b.orderIndex,
    );

    return {
      id: entity.id,
      massDate: entity.massDate,
      songs: sorted.map((song) => ({
        id: song.id,
        orderIndex: song.orderIndex,
        category: song.category,
        songId: song.songId,
        song: song.song ? SongMapper.toDomain(song.song).toPrimitives() : null,
      })),
    };
  }
}
