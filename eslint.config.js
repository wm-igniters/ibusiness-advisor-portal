import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

const crossFeature = {
  group: ['@/features/*/**'],
  message: 'Import another feature only through its index.js.',
}

// The last matching no-restricted-imports block wins for a file, so every
// layer block repeats the cross-feature rule.
const layer = (files, group, message) => ({
  files,
  rules: {
    'no-restricted-imports': ['error', { patterns: [crossFeature, { group, message }] }],
  },
})

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ['src/**/*.{js,jsx}'],
    rules: { 'no-restricted-imports': ['error', { patterns: [crossFeature] }] },
  },
  layer(
    ['src/features/*/domain/**'],
    ['react', 'react-*', '@tanstack/*', '**/application/**', '**/infrastructure/**', '**/ui/**', '@/app/**', '@/shared/**'],
    'domain must stay plain JavaScript with no outer layers.',
  ),
  layer(
    ['src/features/*/application/**'],
    ['react', 'react-*', '@tanstack/*', '**/infrastructure/**', '**/ui/**', '@/app/**', '@/shared/**'],
    'application may import only domain.',
  ),
  layer(
    ['src/features/*/infrastructure/**'],
    ['react', 'react-*', '@tanstack/*', '**/ui/**', '@/app/**'],
    'infrastructure may import only domain, application and shared/lib.',
  ),
  layer(
    ['src/features/*/ui/**'],
    ['**/infrastructure/**', '@/app/**'],
    'ui reaches infrastructure only through useDependencies().',
  ),
  layer(
    ['src/shared/**'],
    ['@/features/**', '@/app/**'],
    'shared must not depend on features or app.',
  ),
])
