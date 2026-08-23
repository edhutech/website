import { describe, expect, it } from 'vitest';
import {
  getNextTheme,
  isTheme,
  readStoredTheme,
} from '../../src/shared/theme/theme';

describe('theme helpers', () => {
  it('accepts only the supported theme values', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('system')).toBe(false);
    expect(isTheme(null)).toBe(false);
  });

  it('reads a valid stored preference without using the operating system', () => {
    expect(
      readStoredTheme({
        getItem: () => 'dark',
      }),
    ).toBe('dark');
    expect(
      readStoredTheme({
        getItem: () => null,
      }),
    ).toBeNull();
    expect(
      readStoredTheme({
        getItem: () => 'system',
      }),
    ).toBeNull();
  });

  it('returns the opposite explicit theme', () => {
    expect(getNextTheme('light')).toBe('dark');
    expect(getNextTheme('dark')).toBe('light');
  });
});
