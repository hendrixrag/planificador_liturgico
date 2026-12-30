import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { LiturgyProgram } from '../../domain/entities/liturgy-program';
import { LiturgyProgramRepository } from '../../domain/repositories/liturgy-program.repository';
import { LiturgyProgramReadModel } from '../../domain/read-models/liturgy-program.read-model';
import { CreateLiturgyProgramUseCase } from './create-liturgy-program.use-case';

describe('CreateLiturgyProgramUseCase', () => {
  const save = jest.fn((program: LiturgyProgram) =>
    Promise.resolve({
      id: 1,
      massDate: program.massDate.value,
      songs: [],
    } as LiturgyProgramReadModel),
  );
  const repository = { save } as unknown as LiturgyProgramRepository;

  const useCase = new CreateLiturgyProgramUseCase(repository);

  it('construye el agregado y delega el guardado en el repositorio', async () => {
    await useCase.execute({
      massDate: '2026-03-15',
      songs: [
        { songId: 12, category: LiturgicalCategory.ENTRY },
        { songId: 22, category: LiturgicalCategory.HOLY },
      ],
    });

    expect(save).toHaveBeenCalledTimes(1);
    const saved = save.mock.calls[0][0];
    expect(saved.massDate.value).toBe('2026-03-15');
    expect(saved.songs).toHaveLength(2);
  });
});
