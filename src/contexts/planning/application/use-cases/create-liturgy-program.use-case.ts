import { Inject, Injectable } from '@nestjs/common';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgyProgram } from '../../domain/entities/liturgy-program';
import { LiturgyProgramSong } from '../../domain/entities/liturgy-program-song';
import { MassDate } from '../../domain/value-objects/mass-date.value-object';
import { LiturgyProgramRepository } from '../../domain/repositories/liturgy-program.repository';
import { LiturgyProgramReadModel } from '../../domain/read-models/liturgy-program.read-model';

export interface CreateLiturgyProgramCommand {
  massDate: string;
  songs: { songId: number; category: LiturgicalCategory }[];
}

@Injectable()
export class CreateLiturgyProgramUseCase {
  constructor(
    @Inject(LiturgyProgramRepository)
    private readonly repository: LiturgyProgramRepository,
  ) {}

  async execute(
    command: CreateLiturgyProgramCommand,
  ): Promise<LiturgyProgramReadModel> {
    // El agregado valida que haya cantos y que respeten el orden litúrgico.
    const program = LiturgyProgram.create({
      massDate: new MassDate(command.massDate),
      songs: command.songs.map(
        (song) => new LiturgyProgramSong(song.songId, song.category),
      ),
    });

    // El repositorio valida que los cantos referenciados existan en Repertoire.
    return this.repository.save(program);
  }
}
