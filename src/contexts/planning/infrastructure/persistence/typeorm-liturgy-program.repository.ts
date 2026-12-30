import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { LiturgyProgram } from '../../domain/entities/liturgy-program';
import { LiturgyProgramRepository } from '../../domain/repositories/liturgy-program.repository';
import { LiturgyProgramReadModel } from '../../domain/read-models/liturgy-program.read-model';
import { SongsNotFoundError } from '../../domain/errors/liturgy-program.errors';
import { SongEntity } from '../../../repertoire/infrastructure/persistence/song.entity';
import { LiturgyProgramEntity } from './liturgy-program.entity';
import { LiturgyProgramMapper } from './liturgy-program.mapper';

@Injectable()
export class TypeOrmLiturgyProgramRepository extends LiturgyProgramRepository {
  constructor(
    @InjectRepository(LiturgyProgramEntity)
    private readonly repository: Repository<LiturgyProgramEntity>,
    @InjectRepository(SongEntity)
    private readonly songRepository: Repository<SongEntity>,
  ) {
    super();
  }

  async save(program: LiturgyProgram): Promise<LiturgyProgramReadModel> {
    const songIds = [...new Set(program.songs.map((song) => song.songId))];
    const songs = songIds.length
      ? await this.songRepository.find({ where: { id: In(songIds) } })
      : [];
    const songMap = new Map(songs.map((song) => [song.id, song]));

    // Validación cross-context: todos los cantos referenciados deben existir.
    const missing = songIds.filter((id) => !songMap.has(id));
    if (missing.length > 0) {
      throw new SongsNotFoundError(missing);
    }

    const entity = LiturgyProgramMapper.toEntity(program, songMap);
    const saved = await this.repository.save(entity);

    return this.findByIdOrFail(saved.id);
  }

  async findAll(): Promise<LiturgyProgramReadModel[]> {
    const entities = await this.repository.find({
      order: { massDate: 'ASC', id: 'DESC' },
    });
    return entities.map((entity) => LiturgyProgramMapper.toReadModel(entity));
  }

  async findById(id: number): Promise<LiturgyProgramReadModel | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? LiturgyProgramMapper.toReadModel(entity) : null;
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  private async findByIdOrFail(id: number): Promise<LiturgyProgramReadModel> {
    const entity = await this.repository.findOneOrFail({ where: { id } });
    return LiturgyProgramMapper.toReadModel(entity);
  }
}
