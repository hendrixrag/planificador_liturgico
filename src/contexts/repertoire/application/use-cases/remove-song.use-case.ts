import { Inject, Injectable } from '@nestjs/common';
import { SongRepository } from '../../domain/repositories/song.repository';

@Injectable()
export class RemoveSongUseCase {
  constructor(
    @Inject(SongRepository) private readonly repository: SongRepository,
  ) {}

  async execute(id: number): Promise<void> {
    await this.repository.remove(id);
  }
}
