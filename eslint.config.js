import { globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';

export default [
  globalIgnores(['.astro/**', 'dist/**']),
  ...astro.configs.recommended,
];
