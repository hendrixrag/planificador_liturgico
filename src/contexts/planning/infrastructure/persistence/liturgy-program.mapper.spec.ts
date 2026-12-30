import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgicalSeason } from '../../../../shared/domain/constants/liturgical-seasons.constant';
import { LiturgyProgram } from '../../domain/entities/liturgy-program';
import { LiturgyProgramSong } from '../../domain/entities/liturgy-program-song';
import { MassDate } from '../../domain/value-objects/mass-date.value-object';
import { SongEntity } from '../../../repertoire/infrastructure/persistence/song.entity';
import { LiturgyProgramEntity } from './liturgy-program.entity';
import { LiturgyProgramSongEntity } from './liturgy-program-song.entity';
import { LiturgyProgramMapper } from './liturgy-program.mapper';

describe('LiturgyProgramMapper', () => {
  const buildSongEntity = (id: number): SongEntity => {
    const song = new SongEntity();
    song.id = id;
    song.title = 'Ven Espíritu Santo';
    song.lyrics = 'Ven, Espíritu Santo, llena los corazones de tus fieles...';
    song.key = 'G';
    song.bpm = 74;
    song.category = [LiturgicalCategory.ENTRY];
    song.liturgicalSeason = [
      LiturgicalSeason.PENTECOST,
      LiturgicalSeason.ORDINARY_TIME,
    ];
    song.isActive = true;
    return song;
  };

  it('mapea el agregado a la entidad TypeORM con orderIndex', () => {
    const songEntity = buildSongEntity(12);
    const program = LiturgyProgram.create({
      massDate: new MassDate('2026-03-15'),
      songs: [
        new LiturgyProgramSong(12, LiturgicalCategory.ENTRY),
        new LiturgyProgramSong(22, LiturgicalCategory.HOLY),
      ],
    });

    const entity = LiturgyProgramMapper.toEntity(
      program,
      new Map([[12, songEntity]]),
    );

    expect(entity).toBeInstanceOf(LiturgyProgramEntity);
    expect(entity.massDate).toBe('2026-03-15');
    expect(entity.songs).toHaveLength(2);
    expect(entity.songs[0].orderIndex).toBe(1);
    expect(entity.songs[1].orderIndex).toBe(2);
    expect(entity.songs[0].songId).toBe(12);
    expect(entity.songs[0].song).toBe(songEntity);
  });

  it('mapea la entidad a un read-model con el canto completo', () => {
    const songEntity = buildSongEntity(12);

    const songEntry = new LiturgyProgramSongEntity();
    songEntry.id = 41;
    songEntry.orderIndex = 1;
    songEntry.category = LiturgicalCategory.ENTRY;
    songEntry.songId = 12;
    songEntry.song = songEntity;

    const programEntity = new LiturgyProgramEntity();
    programEntity.id = 3;
    programEntity.massDate = '2026-03-15';
    programEntity.songs = [songEntry];

    const readModel = LiturgyProgramMapper.toReadModel(programEntity);

    expect(readModel.id).toBe(3);
    expect(readModel.massDate).toBe('2026-03-15');
    expect(readModel.songs).toHaveLength(1);
    expect(readModel.songs[0].songId).toBe(12);
    expect(readModel.songs[0].song?.title).toBe('Ven Espíritu Santo');
    expect(readModel.songs[0].song?.key).toBe('G');
  });

  it('ordena las entradas por orderIndex al leer', () => {
    const second = new LiturgyProgramSongEntity();
    second.id = 42;
    second.orderIndex = 2;
    second.category = LiturgicalCategory.HOLY;
    second.songId = 22;
    second.song = buildSongEntity(22);

    const first = new LiturgyProgramSongEntity();
    first.id = 41;
    first.orderIndex = 1;
    first.category = LiturgicalCategory.ENTRY;
    first.songId = 12;
    first.song = buildSongEntity(12);

    const programEntity = new LiturgyProgramEntity();
    programEntity.id = 3;
    programEntity.massDate = '2026-03-15';
    programEntity.songs = [second, first];

    const readModel = LiturgyProgramMapper.toReadModel(programEntity);

    expect(readModel.songs[0].orderIndex).toBe(1);
    expect(readModel.songs[1].orderIndex).toBe(2);
  });
});
