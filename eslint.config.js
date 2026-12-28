import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

const crossFeature = {
  group: ['@/features/*/**'],
  message: 'Import another feature only through its index.js.',
}

const frameworks = ['react', 'react-*', '@tanstack/*', 'axios', 'i18next']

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
    [...frameworks, '**/application/**', '**/infrastructure/**', '**/presentation/**', '@/app/**', '@/shared/**'],
    'domain must stay plain JavaScript with no outer layers.',
  ),
  layer(
    ['src/features/*/application/**'],
    [...frameworks, '**/infrastructure/**', '**/presentation/**', '@/app/**', '@/shared/**'],
    'application may import only domain.',
  ),
  layer(
    ['src/features/*/infrastructure/**'],
    ['react', 'react-*', '@tanstack/*', '**/presentation/**', '@/app/**'],
    'infrastructure may import only domain, application, security and src/infrastructure.',
  ),
  layer(
    ['src/features/*/presentation/**'],
    ['axios', '**/infrastructure/**', '@/app/**'],
    'presentation reaches infrastructure only through useDependencies().',
  ),
  layer(
    ['src/infrastructure/**', 'src/security/**'],
    ['@/features/**', '@/app/**', '@/shared/**'],
    'infrastructure and security must not depend on features, app or shared.',
  ),
  layer(
    ['src/shared/**'],
    ['axios', '@/features/**', '@/app/**', '@/infrastructure/**'],
    'shared must not depend on features, app or infrastructure.',
  ),
  {
    files: ['src/**/*.{js,jsx}'],
    ignores: ['src/app/config/runtime-config.js'],
    rules: {
      'no-restricted-syntax': ['error', {
        selector: "MemberExpression[object.type='MetaProperty'][property.name='env']",
        message: 'Read settings from app/config/runtime-config.js.',
      }],
    },
  },
])
