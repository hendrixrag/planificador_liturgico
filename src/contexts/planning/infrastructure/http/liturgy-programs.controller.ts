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
import { CreateLiturgyProgramUseCase } from '../../application/use-cases/create-liturgy-program.use-case';
import { FindLiturgyProgramsUseCase } from '../../application/use-cases/find-liturgy-programs.use-case';
import { FindLiturgyProgramUseCase } from '../../application/use-cases/find-liturgy-program.use-case';
import { RemoveLiturgyProgramUseCase } from '../../application/use-cases/remove-liturgy-program.use-case';
import { LiturgyProgramReadModel } from '../../domain/read-models/liturgy-program.read-model';
import { CreateLiturgyProgramDto } from './dto/create-liturgy-program.dto';
import { LiturgyProgramResponseDto } from './dto/liturgy-program-response.dto';

@ApiTags('Liturgy Programs')
@Controller('liturgy-programs')
export class LiturgyProgramsController {
  constructor(
    private readonly createProgram: CreateLiturgyProgramUseCase,
    private readonly findPrograms: FindLiturgyProgramsUseCase,
    private readonly findProgram: FindLiturgyProgramUseCase,
    private readonly removeProgram: RemoveLiturgyProgramUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un cancionero para una misa' })
  @ApiBody({
    type: CreateLiturgyProgramDto,
    examples: {
      cancioneroDomingo: {
        summary: 'Cancionero para misa dominical',
        value: {
          massDate: '2026-03-15',
          songs: [
            { songId: 12, category: 'Entrada' },
            { songId: 18, category: 'Salmo responsorial' },
            { songId: 22, category: 'Santo' },
            { songId: 26, category: 'Comunión' },
            { songId: 30, category: 'Salida' },
          ],
        },
      },
    },
  })
  @ApiCreatedResponse({ type: LiturgyProgramResponseDto })
  create(
    @Body() dto: CreateLiturgyProgramDto,
  ): Promise<LiturgyProgramReadModel> {
    return this.createProgram.execute(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar cancioneros planificados' })
  @ApiOkResponse({ type: LiturgyProgramResponseDto, isArray: true })
  findAll(): Promise<LiturgyProgramReadModel[]> {
    return this.findPrograms.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un cancionero por ID' })
  @ApiParam({ name: 'id', type: Number, example: 3 })
  @ApiOkResponse({ type: LiturgyProgramResponseDto })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<LiturgyProgramReadModel> {
    const program = await this.findProgram.execute(id);

    if (!program) {
      throw new NotFoundException(`Cancionero con id ${id} no encontrado`);
    }

    return program;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un cancionero por ID' })
  @ApiParam({ name: 'id', type: Number, example: 3 })
  @ApiNoContentResponse({ description: 'Cancionero eliminado correctamente' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.removeProgram.execute(id);
  }
}
