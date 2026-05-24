import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))

// Playground-only Vite config. The library itself is built with tsup.
// We resolve `lightui` and `lightui/<x>` to the source so the playground
// gets hot reload as we author components.
export default defineConfig({
  root: resolve(here, 'playground'),
  publicDir: resolve(here, 'playground/public'),
  resolve: {
    alias: [
      { find: /^lightui\/styles\.css$/, replacement: resolve(here, 'src/styles/styles.css') },
      { find: /^lightui\/provider$/, replacement: resolve(here, 'src/provider/index.ts') },
      { find: /^lightui\/([^/]+)$/, replacement: resolve(here, 'src/components/$1/index.ts') },
      { find: /^lightui$/, replacement: resolve(here, 'src/index.ts') },
    ],
  },
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  build: {
    outDir: resolve(here, 'playground-dist'),
    emptyOutDir: true,
  },
})
