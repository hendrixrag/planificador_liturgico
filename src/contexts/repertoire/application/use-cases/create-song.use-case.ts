import { Inject, Injectable } from '@nestjs/common';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgicalSeason } from '../../../../shared/domain/constants/liturgical-seasons.constant';
import { Song } from '../../domain/entities/song';
import { SongRepository } from '../../domain/repositories/song.repository';
import { Bpm } from '../../domain/value-objects/bpm.value-object';
import { Lyrics } from '../../domain/value-objects/lyrics.value-object';
import { MusicalKey } from '../../domain/value-objects/musical-key.value-object';
import { SongTitle } from '../../domain/value-objects/song-title.value-object';

export interface CreateSongCommand {
  title: string;
  lyrics: string;
  key?: string;
  bpm?: number | null;
  category: LiturgicalCategory[];
  liturgicalSeason: LiturgicalSeason[];
}

@Injectable()
export class CreateSongUseCase {
  constructor(
    @Inject(SongRepository) private readonly repository: SongRepository,
  ) {}

  async execute(command: CreateSongCommand): Promise<Song> {
    const song = Song.create({
      title: new SongTitle(command.title),
      lyrics: new Lyrics(command.lyrics),
      key: new MusicalKey(command.key ?? 'C'),
      bpm: command.bpm != null ? new Bpm(command.bpm) : null,
      category: command.category,
      liturgicalSeason: command.liturgicalSeason,
    });

    return this.repository.save(song);
  }
}
