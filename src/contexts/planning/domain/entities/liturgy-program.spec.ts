import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { LiturgicalCategory } from '../../../../shared/domain/constants/liturgical-categories.constant';
import { MassDate } from '../value-objects/mass-date.value-object';
import { LiturgyProgramSong } from './liturgy-program-song';
import { LiturgyProgram } from './liturgy-program';

describe('LiturgyProgram (Aggregate)', () => {
  const song = (category: LiturgicalCategory) =>
    new LiturgyProgramSong(1, category);

  const buildProps = () => ({
    massDate: new MassDate('2026-03-15'),
    songs: [
      new LiturgyProgramSong(12, LiturgicalCategory.ENTRY),
      new LiturgyProgramSong(18, LiturgicalCategory.PSALM),
      new LiturgyProgramSong(22, LiturgicalCategory.HOLY),
    ],
  });

  it('crea un cancionero válido', () => {
    const program = LiturgyProgram.create(buildProps());

    expect(program.id).toBeNull();
    expect(program.massDate.value).toBe('2026-03-15');
    expect(program.songs).toHaveLength(3);
  });

  it('lanza DomainError si el cancionero está vacío', () => {
    expect(() => LiturgyProgram.create({ ...buildProps(), songs: [] })).toThrow(
      DomainError,
    );
  });

  it('lanza DomainError si el orden no respeta la secuencia litúrgica', () => {
    const outOfOrder = {
      massDate: new MassDate('2026-03-15'),
      songs: [
        new LiturgyProgramSong(26, LiturgicalCategory.COMMUNION),
        new LiturgyProgramSong(12, LiturgicalCategory.ENTRY),
      ],
    };

    expect(() => LiturgyProgram.create(outOfOrder)).toThrow(DomainError);
  });

  it('permite repetir la misma categoría consecutivamente', () => {
    const program = LiturgyProgram.create({
      massDate: new MassDate('2026-03-15'),
      songs: [
        new LiturgyProgramSong(12, LiturgicalCategory.ENTRY),
        new LiturgyProgramSong(13, LiturgicalCategory.ENTRY),
      ],
    });

    expect(program.songs).toHaveLength(2);
  });

  it('expone la lista de cantos como copia (inmutable)', () => {
    const props = buildProps();
    const program = LiturgyProgram.create(props);

    props.songs.push(song(LiturgicalCategory.RECESSIONAL));

    expect(program.songs).toHaveLength(3);
  });
});
