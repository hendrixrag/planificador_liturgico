import { Inject, Injectable } from '@nestjs/common';
import { LiturgyProgramRepository } from '../../domain/repositories/liturgy-program.repository';

@Injectable()
export class RemoveLiturgyProgramUseCase {
  constructor(
    @Inject(LiturgyProgramRepository)
    private readonly repository: LiturgyProgramRepository,
  ) {}

  async execute(id: number): Promise<void> {
    await this.repository.remove(id);
  }
}
