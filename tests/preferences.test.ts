import { afterEach, expect, it, vi } from 'vitest';
import { preferenceStorage, savedChoice } from '../src/state/preferences';

afterEach(() => { vi.unstubAllGlobals(); });

it('ignores obsolete or malformed preferences', () => {
  for (const value of [null, true, {}, { body: 'old' }]) {
    expect(savedChoice(value, 'body', ['male', 'female'], 'male')).toBe('male');
  }
  expect(savedChoice({ body: 'female' }, 'body', ['male', 'female'], 'male')).toBe('female');
});

it('keeps working when storage is blocked or full', () => {
  const deny = () => { throw new Error('Unavailable'); };
  vi.stubGlobal('localStorage', { getItem: deny, setItem: deny, removeItem: deny });
  const storage = preferenceStorage();
  expect(storage.getItem('test')).toBeNull();
  storage.setItem('test', 'value');
  storage.removeItem('test');
});

it('avoids writing unchanged settings on viewer updates', () => {
  const setItem = vi.fn();
  vi.stubGlobal('localStorage', { getItem: () => 'old', setItem });
  const storage = preferenceStorage();
  storage.getItem('test');
  for (const value of ['old', 'new', 'new']) storage.setItem('test', value);
  expect(setItem).toHaveBeenCalledTimes(1);
});
