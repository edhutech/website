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
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@pages/*'],
              message: 'ui-catalog must not import route pages.',
            },
            {
              regex:
                '^@modules/(?!about/ui/IndexedItem\\.astro$|blog/ui/ArticleCard\\.astro$|blog/ui/ArticleHeader\\.astro$|contact/ContactForm\\.astro$|home/HomeHeroVisual\\.astro$|services/OfferCard\\.astro$|ui-catalog(?:/|$))',
              message:
                'ui-catalog may import only approved representative module UI.',
            },
          ],
        },
      ],
    },
  },
];
