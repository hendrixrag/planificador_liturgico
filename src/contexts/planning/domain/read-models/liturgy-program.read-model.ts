import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { SongPrimitives } from '../../../repertoire/domain/entities/song';

/**
 * Proyección de LECTURA de una entrada del cancionero. A diferencia del
 * agregado (que solo referencia `songId`), el read-model incluye el canto
 * completo (`song`) para que la API devuelva el mismo shape de siempre.
 */
export interface LiturgyProgramSongReadModel {
  id: number;
  orderIndex: number;
  category: LiturgicalCategory;
  songId: number;
  song: SongPrimitives | null;
}

export interface LiturgyProgramReadModel {
  id: number;
  massDate: string;
  songs: LiturgyProgramSongReadModel[];
}
