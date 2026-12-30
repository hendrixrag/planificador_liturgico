import { ApiProperty } from '@nestjs/swagger';
import { LiturgicalCategory } from '../../../../../shared/domain/constants/liturgical-categories.constant';
import { SongResponseDto } from '../../../../repertoire/infrastructure/http/dto/song-response.dto';

export class LiturgyProgramSongResponseDto {
  @ApiProperty({ example: 41 })
  id: number;

  @ApiProperty({
    example: 1,
    description: 'Orden del canto dentro del cancionero',
  })
  orderIndex: number;

  @ApiProperty({ enum: LiturgicalCategory, example: LiturgicalCategory.ENTRY })
  category: LiturgicalCategory;

  @ApiProperty({ example: 12 })
  songId: number;

  @ApiProperty({ type: () => SongResponseDto, nullable: true })
  song: SongResponseDto | null;
}

export class LiturgyProgramResponseDto {
  @ApiProperty({ example: 3 })
  id: number;

  @ApiProperty({ example: '2026-03-15' })
  massDate: string;

  @ApiProperty({ type: () => LiturgyProgramSongResponseDto, isArray: true })
  songs: LiturgyProgramSongResponseDto[];
}
