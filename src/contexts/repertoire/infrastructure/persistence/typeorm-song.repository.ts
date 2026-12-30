import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from '../../domain/entities/song';
import { SongRepository } from '../../domain/repositories/song.repository';
import { SongEntity } from './song.entity';
import { SongMapper } from './song.mapper';

@Injectable()
export class TypeOrmSongRepository extends SongRepository {
  constructor(
    @InjectRepository(SongEntity)
    private readonly repository: Repository<SongEntity>,
  ) {
    super();
  }

  async save(song: Song): Promise<Song> {
    const entity = SongMapper.toEntity(song);
    const saved = await this.repository.save(entity);
    return SongMapper.toDomain(saved);
  }

  async findById(id: number): Promise<Song | null> {
    const entity = await this.repository.findOneBy({ id });
    return entity ? SongMapper.toDomain(entity) : null;
  }

  async findAll(): Promise<Song[]> {
    const entities = await this.repository.find();
    return entities.map((entity) => SongMapper.toDomain(entity));
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
