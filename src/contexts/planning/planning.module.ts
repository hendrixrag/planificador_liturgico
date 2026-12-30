import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LiturgyProgramRepository } from './domain/repositories/liturgy-program.repository';
import { CreateLiturgyProgramUseCase } from './application/use-cases/create-liturgy-program.use-case';
import { FindLiturgyProgramsUseCase } from './application/use-cases/find-liturgy-programs.use-case';
import { FindLiturgyProgramUseCase } from './application/use-cases/find-liturgy-program.use-case';
import { RemoveLiturgyProgramUseCase } from './application/use-cases/remove-liturgy-program.use-case';
import { TypeOrmLiturgyProgramRepository } from './infrastructure/persistence/typeorm-liturgy-program.repository';
import { LiturgyProgramEntity } from './infrastructure/persistence/liturgy-program.entity';
import { LiturgyProgramSongEntity } from './infrastructure/persistence/liturgy-program-song.entity';
import { SongEntity } from '../repertoire/infrastructure/persistence/song.entity';
import { LiturgyProgramsController } from './infrastructure/http/liturgy-programs.controller';

/**
 * Punto de entrada del contexto Planning.
 *
 * Nota: también registra `SongEntity` porque este contexto necesita el
 * repositorio TypeORM de `songs` para validar que los cantos referenciados
 * existan (referencia cross-context Planning → Repertoire).
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      LiturgyProgramEntity,
      LiturgyProgramSongEntity,
      SongEntity,
    ]),
  ],
  controllers: [LiturgyProgramsController],
  providers: [
    {
      provide: LiturgyProgramRepository,
      useClass: TypeOrmLiturgyProgramRepository,
    },
    CreateLiturgyProgramUseCase,
    FindLiturgyProgramsUseCase,
    FindLiturgyProgramUseCase,
    RemoveLiturgyProgramUseCase,
  ],
})
export class PlanningModule {}
