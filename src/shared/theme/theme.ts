export const themeStorageKey = 'edhutech-theme';

export const themes = ['light', 'dark'] as const;

export type Theme = (typeof themes)[number];

export type ThemeStorage = Pick<Storage, 'getItem' | 'setItem'>;

export const isTheme = (value: string | null): value is Theme =>
  value !== null && themes.includes(value as Theme);

export const readStoredTheme = (
  storage: Pick<Storage, 'getItem'>,
): Theme | null => {
  try {
    const storedTheme = storage.getItem(themeStorageKey);
    return isTheme(storedTheme) ? storedTheme : null;
  } catch {
    return null;
  }
};

export const getNextTheme = (theme: Theme): Theme =>
  theme === 'dark' ? 'light' : 'dark';
