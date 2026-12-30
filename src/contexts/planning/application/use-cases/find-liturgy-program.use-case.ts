import { Inject, Injectable } from '@nestjs/common';
import { LiturgyProgramRepository } from '../../domain/repositories/liturgy-program.repository';
import { LiturgyProgramReadModel } from '../../domain/read-models/liturgy-program.read-model';

@Injectable()
export class FindLiturgyProgramUseCase {
  constructor(
    @Inject(LiturgyProgramRepository)
    private readonly repository: LiturgyProgramRepository,
  ) {}

  async execute(id: number): Promise<LiturgyProgramReadModel | null> {
    return this.repository.findById(id);
  }
}
