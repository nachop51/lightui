import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores([
    'dist',
    'playground-dist',
    'node_modules',
    '.nitro',
    '.output',
    // Astro generates types here; not worth linting (`any` is its choice).
    'docs/.astro',
    'docs/dist',
    'docs/src/env.d.ts',
  ]),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      // Empty interfaces extending a base type are idiomatic for libraries that
      // re-export primitive props (e.g. `interface SeparatorProps extends … {}`).
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },
  // Library source: tighter on bugs, looser on patterns that are conventional in
  // a component-library context.
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      // Barrels and primitive re-exports legitimately mix components + values.
      'react-refresh/only-export-components': 'off',
      // ThemeProvider intentionally syncs derived state to localStorage / document
      // inside an effect — exactly the "external system synchronization" the
      // React docs call out as valid.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  // The polymorphic forwardRef helper deliberately uses `any` at the type level
  // to bridge React's non-polymorphic forwardRef into a typed `as` API.
  {
    files: ['src/utils/forward-ref.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  // Docs site has its own conventions: external nav uses full page navigation,
  // generated headings sometimes drop the active prop, hydration-safe mount
  // flags use setState in effect intentionally.
  {
    files: ['docs/**/*.{ts,tsx}'],
    rules: {
      'react-hooks/immutability': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-refresh/only-export-components': 'off',
    },
  },
])
