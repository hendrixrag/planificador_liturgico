import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SongRepository } from './domain/repositories/song.repository';
import { CreateSongUseCase } from './application/use-cases/create-song.use-case';
import { FindSongsUseCase } from './application/use-cases/find-songs.use-case';
import { FindSongUseCase } from './application/use-cases/find-song.use-case';
import { UpdateSongUseCase } from './application/use-cases/update-song.use-case';
import { RemoveSongUseCase } from './application/use-cases/remove-song.use-case';
import { TypeOrmSongRepository } from './infrastructure/persistence/typeorm-song.repository';
import { SongEntity } from './infrastructure/persistence/song.entity';
import { SongsController } from './infrastructure/http/songs.controller';

/**
 * Punto de entrada del contexto Repertoire.
 *
 * Aquí se hace el "cableado": se le dice a Nest que, cuando alguien pida el
 * puerto `SongRepository`, use la implementación TypeORM. Los casos de uso no
 * saben (ni les importa) qué implementación reciben.
 */
@Module({
  imports: [TypeOrmModule.forFeature([SongEntity])],
  controllers: [SongsController],
  providers: [
    { provide: SongRepository, useClass: TypeOrmSongRepository },
    CreateSongUseCase,
    FindSongsUseCase,
    FindSongUseCase,
    UpdateSongUseCase,
    RemoveSongUseCase,
  ],
})
export class RepertoireModule {}
