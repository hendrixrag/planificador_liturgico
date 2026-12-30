import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgicalSeason } from '../../../../shared/domain/constants/liturgical-seasons.constant';
import { Song } from '../../domain/entities/song';
import { Bpm } from '../../domain/value-objects/bpm.value-object';
import { Lyrics } from '../../domain/value-objects/lyrics.value-object';
import { MusicalKey } from '../../domain/value-objects/musical-key.value-object';
import { SongTitle } from '../../domain/value-objects/song-title.value-object';
import { SongEntity } from './song.entity';
import { SongMapper } from './song.mapper';

describe('SongMapper', () => {
  const song = Song.hydrate(7, {
    title: new SongTitle('Santo, Santo, Santo'),
    lyrics: new Lyrics('Santo, Santo, Santo es el Señor del universo...'),
    key: new MusicalKey('C'),
    bpm: new Bpm(74),
    category: [LiturgicalCategory.HOLY],
    liturgicalSeason: [LiturgicalSeason.ORDINARY_TIME],
    isActive: true,
  });

  it('mapea el agregado a la entidad TypeORM', () => {
    const entity = SongMapper.toEntity(song);

    expect(entity).toBeInstanceOf(SongEntity);
    expect(entity.id).toBe(7);
    expect(entity.title).toBe('Santo, Santo, Santo');
    expect(entity.key).toBe('C');
    expect(entity.bpm).toBe(74);
    expect(entity.category).toEqual([LiturgicalCategory.HOLY]);
    expect(entity.isActive).toBe(true);
  });

  it('mapea la entidad TypeORM de vuelta al agregado (round-trip)', () => {
    const entity = SongMapper.toEntity(song);
    const restored = SongMapper.toDomain(entity);

    expect(restored.id?.value).toBe(7);
    expect(restored.title.value).toBe('Santo, Santo, Santo');
    expect(restored.key.value).toBe('C');
    expect(restored.bpm?.value).toBe(74);
    expect(restored.category).toEqual([LiturgicalCategory.HOLY]);
    expect(restored.liturgicalSeason).toEqual([LiturgicalSeason.ORDINARY_TIME]);
    expect(restored.isActive).toBe(true);
  });

  it('mapea un canto sin bpm (null) correctamente', () => {
    const withoutBpm = Song.hydrate(2, {
      title: new SongTitle('Aleluya'),
      lyrics: new Lyrics('Aleluya, aleluya, el Señor resucitó...'),
      key: new MusicalKey('E'),
      bpm: null,
      category: [LiturgicalCategory.GOSPEL_ACCLAMATION],
      liturgicalSeason: [LiturgicalSeason.EASTER],
      isActive: true,
    });

    const entity = SongMapper.toEntity(withoutBpm);
    const restored = SongMapper.toDomain(entity);

    expect(entity.bpm).toBeNull();
    expect(restored.bpm).toBeNull();
  });
});
