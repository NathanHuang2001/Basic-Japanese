import { connect, disconnect, ownerOf } from '@/lib/matchConnections';

describe('matchConnections', () => {
  it('connects a kana to a romaji', () => {
    expect(connect({}, 0, 2)).toEqual({ 0: 2 });
  });

  it('replaces the old line when a kana is connected again', () => {
    expect(connect({ 0: 2 }, 0, 3)).toEqual({ 0: 3 });
  });

  it('moves the line when a romaji is already used by another kana', () => {
    expect(connect({ 0: 2 }, 1, 2)).toEqual({ 1: 2 });
  });

  it('removes a connection without changing the input', () => {
    const before = { 0: 2, 1: 3 };
    expect(disconnect(before, 0)).toEqual({ 1: 3 });
    expect(before).toEqual({ 0: 2, 1: 3 });
  });

  it('finds the kana that owns a romaji', () => {
    expect(ownerOf({ 4: 1 }, 1)).toBe(4);
    expect(ownerOf({ 4: 1 }, 0)).toBeUndefined();
  });
});
