import { Inject, Injectable } from '@nestjs/common';
import { Song } from '../../domain/entities/song';
import { SongRepository } from '../../domain/repositories/song.repository';

@Injectable()
export class FindSongsUseCase {
  constructor(
    @Inject(SongRepository) private readonly repository: SongRepository,
  ) {}

  async execute(): Promise<Song[]> {
    return this.repository.findAll();
  }
}
