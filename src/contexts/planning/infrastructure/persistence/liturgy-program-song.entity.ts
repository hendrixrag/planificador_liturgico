import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { SongEntity } from '../../../repertoire/infrastructure/persistence/song.entity';
import { LiturgyProgramEntity } from './liturgy-program.entity';

@Entity('liturgy_program_songs')
export class LiturgyProgramSongEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    example: 1,
    description: 'Orden del canto dentro del cancionero',
  })
  @Column({ type: 'int' })
  orderIndex: number;

  @ApiProperty({
    enum: LiturgicalCategory,
    example: LiturgicalCategory.ENTRY,
    description: 'Momento litúrgico donde se usará el canto',
  })
  @Column({ type: 'enum', enum: LiturgicalCategory })
  category: LiturgicalCategory;

  @ApiProperty({ example: 3 })
  @Column({ type: 'int' })
  songId: number;

  @ApiProperty({ type: () => SongEntity })
  @ManyToOne(() => SongEntity, { eager: true, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'songId' })
  song: SongEntity;

  @ManyToOne(() => LiturgyProgramEntity, (program) => program.songs, {
    onDelete: 'CASCADE',
  })
  liturgyProgram: LiturgyProgramEntity;
}
