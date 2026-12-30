import { Inject, Injectable } from '@nestjs/common';
import { Song } from '../../domain/entities/song';
import { SongRepository } from '../../domain/repositories/song.repository';

@Injectable()
export class FindSongUseCase {
  constructor(
    @Inject(SongRepository) private readonly repository: SongRepository,
  ) {}

  async execute(id: number): Promise<Song | null> {
    return this.repository.findById(id);
  }
}
