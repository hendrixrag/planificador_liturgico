import { Song } from '../entities/song';

/**
 * Puerto de SALIDA (output port) del contexto Repertoire.
 *
 * El dominio declara QUÉ necesita persistir, pero no CÓMO. La implementación
 * concreta (TypeORM, en `infrastructure/persistence`) extiende esta clase.
 *
 * Se usa una clase abstracta (y no una interfaz) porque en TypeScript las
 * interfaces se borran en tiempo de ejecución y Nest no puede usarlas como
 * token de inyección. Una clase abstracta conserva el tipo y el token.
 */
export abstract class SongRepository {
  abstract save(song: Song): Promise<Song>;
  abstract findById(id: number): Promise<Song | null>;
  abstract findAll(): Promise<Song[]>;
  abstract remove(id: number): Promise<void>;
}
