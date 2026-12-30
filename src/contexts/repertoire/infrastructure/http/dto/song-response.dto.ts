import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LiturgicalCategory } from '../../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgicalSeason } from '../../../../../shared/domain/constants/liturgical-seasons.constant';

/** Forma de salida de un canto (documenta el schema de OpenAPI/Swagger). */
export class SongResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Santo, Santo, Santo' })
  title: string;

  @ApiProperty({
    example: 'Santo, Santo, Santo es el Señor, Dios del universo...',
  })
  lyrics: string;

  @ApiProperty({ example: 'C' })
  key: string;

  @ApiPropertyOptional({ example: 72, nullable: true })
  bpm: number | null;

  @ApiProperty({
    enum: LiturgicalCategory,
    isArray: true,
    example: [LiturgicalCategory.HOLY],
  })
  category: LiturgicalCategory[];

  @ApiProperty({
    enum: LiturgicalSeason,
    isArray: true,
    example: [LiturgicalSeason.ORDINARY_TIME],
  })
  liturgicalSeason: LiturgicalSeason[];

  @ApiProperty({ example: true })
  isActive: boolean;
}
