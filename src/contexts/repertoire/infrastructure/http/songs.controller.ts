import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { LITURGICAL_CATEGORIES } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LITURGICAL_SEASONS } from '../../../../shared/domain/constants/liturgical-seasons.constant';
import { MUSICAL_KEYS } from '../../domain/value-objects/musical-key.value-object';
import { SongPrimitives } from '../../domain/entities/song';
import { CreateSongUseCase } from '../../application/use-cases/create-song.use-case';
import { FindSongsUseCase } from '../../application/use-cases/find-songs.use-case';
import { FindSongUseCase } from '../../application/use-cases/find-song.use-case';
import { UpdateSongUseCase } from '../../application/use-cases/update-song.use-case';
import { RemoveSongUseCase } from '../../application/use-cases/remove-song.use-case';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { SongResponseDto } from './dto/song-response.dto';

@ApiTags('Songs')
@Controller('songs')
export class SongsController {
  constructor(
    private readonly createSong: CreateSongUseCase,
    private readonly findSongs: FindSongsUseCase,
    private readonly findSong: FindSongUseCase,
    private readonly updateSong: UpdateSongUseCase,
    private readonly removeSong: RemoveSongUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una canción' })
  @ApiBody({
    type: CreateSongDto,
    examples: {
      ejemplo: {
        summary: 'Canto de entrada',
        value: {
          title: 'Ven Espíritu Santo',
          lyrics: 'Ven, Espíritu Santo, llena los corazones de tus fieles...',
          key: 'G',
          bpm: 74,
          category: ['Entrada'],
          liturgicalSeason: ['Tiempo ordinario', 'Pentecostés'],
        },
      },
    },
  })
  @ApiCreatedResponse({ type: SongResponseDto })
  async create(@Body() dto: CreateSongDto): Promise<SongPrimitives> {
    const song = await this.createSong.execute(dto);
    return song.toPrimitives();
  }

  @Get()
  @ApiOperation({ summary: 'Listar canciones' })
  @ApiOkResponse({ type: SongResponseDto, isArray: true })
  async findAll(): Promise<SongPrimitives[]> {
    const songs = await this.findSongs.execute();
    return songs.map((song) => song.toPrimitives());
  }

  @Get('meta/keys')
  @ApiOperation({ summary: 'Listar tonalidades musicales disponibles' })
  @ApiOkResponse({
    schema: {
      type: 'array',
      items: { type: 'string' },
      example: ['C', 'G', 'D', 'Am'],
    },
  })
  getMusicalKeys(): string[] {
    return [...MUSICAL_KEYS];
  }

  @Get('meta/categories')
  @ApiOperation({ summary: 'Listar categorías litúrgicas disponibles' })
  @ApiOkResponse({
    schema: {
      type: 'array',
      items: { type: 'string' },
      example: ['Entrada', 'Gloria', 'Santo'],
    },
  })
  getLiturgicalCategories(): string[] {
    return [...LITURGICAL_CATEGORIES];
  }

  @Get('meta/seasons')
  @ApiOperation({ summary: 'Listar tiempos litúrgicos disponibles' })
  @ApiOkResponse({
    schema: {
      type: 'array',
      items: { type: 'string' },
      example: ['Adviento', 'Tiempo ordinario', 'Cuaresma'],
    },
  })
  getLiturgicalSeasons(): string[] {
    return [...LITURGICAL_SEASONS];
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una canción por ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiOkResponse({ type: SongResponseDto })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<SongPrimitives> {
    const song = await this.findSong.execute(id);

    if (!song) {
      throw new NotFoundException(`Canción con id ${id} no encontrada`);
    }

    return song.toPrimitives();
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una canción por ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiBody({
    type: UpdateSongDto,
    examples: {
      ejemplo: {
        summary: 'Cambiar solo la tonalidad',
        value: {
          key: 'D',
        },
      },
    },
  })
  @ApiOkResponse({ type: SongResponseDto })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSongDto,
  ): Promise<SongPrimitives> {
    const song = await this.updateSong.execute(id, dto);

    if (!song) {
      throw new NotFoundException(`Canción con id ${id} no encontrada`);
    }

    return song.toPrimitives();
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una canción por ID' })
  @ApiParam({ name: 'id', type: Number, example: 1 })
  @ApiNoContentResponse({ description: 'Canción eliminada correctamente' })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.removeSong.execute(id);
  }
}
