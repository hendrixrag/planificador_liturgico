import { DomainError } from '../../../../shared/domain/errors/domain-error';
import { Bpm } from '../value-objects/bpm.value-object';
import { Lyrics } from '../value-objects/lyrics.value-object';
import { MusicalKey } from '../value-objects/musical-key.value-object';
import { SongTitle } from '../value-objects/song-title.value-object';
import { Song } from './song';

describe('Song (Aggregate)', () => {
  const buildProps = () => ({
    title: new SongTitle('Santo, Santo, Santo'),
    lyrics: new Lyrics('Santo, Santo, Santo es el Señor del universo...'),
    key: new MusicalKey('C'),
  });

  it('crea un canto nuevo sin id y activo por defecto', () => {
    const song = Song.create(buildProps());

    expect(song.id).toBeNull();
    expect(song.isActive).toBe(true);
    expect(song.title.value).toBe('Santo, Santo, Santo');
  });

  it('hidrata un canto persistido con su id', () => {
    const song = Song.hydrate(12, { ...buildProps(), isActive: true });

    expect(song.id?.value).toBe(12);
    expect(song.isActive).toBe(true);
  });

  it('cambia el título con un método de negocio (no un setter)', () => {
    const song = Song.create(buildProps());

    song.changeTitle(new SongTitle('Ven Espíritu Santo'));

    expect(song.title.value).toBe('Ven Espíritu Santo');
  });

  it('guarda el bpm como Value Object', () => {
    const song = Song.create({ ...buildProps(), bpm: new Bpm(74) });

    expect(song.bpm?.value).toBe(74);
  });

  it('desactiva un canto activo', () => {
    const song = Song.create(buildProps());

    song.deactivate();

    expect(song.isActive).toBe(false);
  });

  it('lanza DomainError al desactivar un canto ya inactivo', () => {
    const song = Song.create(buildProps());
    song.deactivate();

    expect(() => song.deactivate()).toThrow(DomainError);
  });

  it('lanza DomainError al activar un canto ya activo', () => {
    const song = Song.create(buildProps());

    expect(() => song.activate()).toThrow(DomainError);
  });
});
