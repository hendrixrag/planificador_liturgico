import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SongEntity } from '../contexts/repertoire/infrastructure/persistence/song.entity';
import { LiturgyProgramsController } from './liturgy-programs.controller';
import { LiturgyProgramsService } from './liturgy-programs.service';
import { LiturgyProgram } from './entities/liturgy-program.entity';
import { LiturgyProgramSong } from './entities/liturgy-program-song.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([LiturgyProgram, LiturgyProgramSong, SongEntity]),
  ],
  controllers: [LiturgyProgramsController],
  providers: [LiturgyProgramsService],
})
export class LiturgyProgramsModule {}
