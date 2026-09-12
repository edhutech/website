import { globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import tsParser from '@typescript-eslint/parser';

export default [
  globalIgnores(['.astro/**', 'dist/**']),
  ...astro.configs.recommended,
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    languageOptions: {
      parser: tsParser,
    },
  },
  {
    files: ['src/shared/**/*.{js,mjs,cjs,ts,tsx,astro}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: ['@pages/*', '@modules/*', '@entities/*'],
        },
      ],
    },
  },
  {
    files: ['src/entities/**/*.{js,mjs,cjs,ts,tsx,astro}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: ['@pages/*', '@modules/*'],
        },
      ],
    },
  },
  {
    files: ['src/modules/**/*.{js,mjs,cjs,ts,tsx,astro}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: ['@pages/*', '@modules/*'],
        },
      ],
    },
  },
  {
    files: ['src/modules/ui-catalog/**/*.{js,mjs,cjs,ts,tsx,astro}'],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
];
