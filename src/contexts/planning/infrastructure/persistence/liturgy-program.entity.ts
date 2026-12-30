import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { LiturgyProgramSongEntity } from './liturgy-program-song.entity';

@Entity('liturgy_programs')
export class LiturgyProgramEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    example: '2026-03-15',
    description: 'Fecha de la misa donde se usará este cancionero',
  })
  @Column({ type: 'date' })
  massDate: string;

  @ApiProperty({ type: () => LiturgyProgramSongEntity, isArray: true })
  @OneToMany(
    () => LiturgyProgramSongEntity,
    (programSong) => programSong.liturgyProgram,
    {
      cascade: ['insert'],
      eager: true,
    },
  )
  songs: LiturgyProgramSongEntity[];
}
