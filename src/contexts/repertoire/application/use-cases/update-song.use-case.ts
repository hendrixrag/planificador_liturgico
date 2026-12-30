import { Inject, Injectable } from '@nestjs/common';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgicalSeason } from '../../../../shared/domain/constants/liturgical-seasons.constant';
import { Song } from '../../domain/entities/song';
import { SongRepository } from '../../domain/repositories/song.repository';
import { Bpm } from '../../domain/value-objects/bpm.value-object';
import { Lyrics } from '../../domain/value-objects/lyrics.value-object';
import { MusicalKey } from '../../domain/value-objects/musical-key.value-object';
import { SongTitle } from '../../domain/value-objects/song-title.value-object';

export interface UpdateSongCommand {
  title?: string;
  lyrics?: string;
  key?: string;
  bpm?: number | null;
  category?: LiturgicalCategory[];
  liturgicalSeason?: LiturgicalSeason[];
}

@Injectable()
export class UpdateSongUseCase {
  constructor(
    @Inject(SongRepository) private readonly repository: SongRepository,
  ) {}

  async execute(id: number, command: UpdateSongCommand): Promise<Song | null> {
    const song = await this.repository.findById(id);

    if (!song) {
      return null;
    }

    // Solo muta los campos presentes (actualización parcial, como el PATCH).
    if (command.title !== undefined) {
      song.changeTitle(new SongTitle(command.title));
    }
    if (command.lyrics !== undefined) {
      song.changeLyrics(new Lyrics(command.lyrics));
    }
    if (command.key !== undefined) {
      song.changeKey(new MusicalKey(command.key));
    }
    if (command.bpm !== undefined) {
      song.changeBpm(command.bpm != null ? new Bpm(command.bpm) : null);
    }
    if (command.category !== undefined) {
      song.changeCategory(command.category);
    }
    if (command.liturgicalSeason !== undefined) {
      song.changeLiturgicalSeason(command.liturgicalSeason);
    }

    return this.repository.save(song);
  }
}
