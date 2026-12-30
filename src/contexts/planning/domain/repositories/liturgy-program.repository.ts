import { LiturgyProgram } from '../entities/liturgy-program';
import { LiturgyProgramReadModel } from '../read-models/liturgy-program.read-model';

/**
 * Puerto de SALIDA del contexto Planning.
 *
 * Los métodos de lectura devuelven un read-model (con el canto completo), no el
 * agregado: las lecturas no necesitan invariantes y así la API preserva su
 * contrato. El agregado solo se usa para CREAR (validar orden litúrgico).
 */
export abstract class LiturgyProgramRepository {
  abstract save(program: LiturgyProgram): Promise<LiturgyProgramReadModel>;
  abstract findAll(): Promise<LiturgyProgramReadModel[]>;
  abstract findById(id: number): Promise<LiturgyProgramReadModel | null>;
  abstract remove(id: number): Promise<void>;
}
