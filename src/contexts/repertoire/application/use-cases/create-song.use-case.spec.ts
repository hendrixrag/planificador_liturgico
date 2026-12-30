import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgicalSeason } from '../../../../shared/domain/constants/liturgical-seasons.constant';
import { Song } from '../../domain/entities/song';
import { SongRepository } from '../../domain/repositories/song.repository';
import { CreateSongUseCase } from './create-song.use-case';

describe('CreateSongUseCase', () => {
  const save = jest.fn((song: Song) => Promise.resolve(song));
  const repository = { save } as unknown as SongRepository;

  const useCase = new CreateSongUseCase(repository);

  it('construye el agregado y delega el guardado en el repositorio', async () => {
    const result = await useCase.execute({
      title: 'Santo, Santo, Santo',
      lyrics: 'Santo, Santo, Santo es el Señor del universo...',
      key: 'C',
      bpm: 74,
      category: [LiturgicalCategory.HOLY],
      liturgicalSeason: [LiturgicalSeason.ORDINARY_TIME],
    });

    expect(save).toHaveBeenCalledTimes(1);
    expect(result).toBeInstanceOf(Song);
    expect(result.title.value).toBe('Santo, Santo, Santo');
    expect(result.key.value).toBe('C');
    expect(result.category).toEqual([LiturgicalCategory.HOLY]);
  });
});
