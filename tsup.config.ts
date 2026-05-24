import { defineConfig } from 'tsup'
import { cp } from 'node:fs/promises'

// Library build. Each entry produces its own bundle so subpath imports
// (`lightui/button`) work without pulling the entire barrel.
export default defineConfig({
  entry: [
    'src/index.ts',
    'src/components/*/index.ts',
    'src/provider/index.ts',
  ],
  format: ['esm'],
  target: 'es2022',
  dts: true,
  clean: true,
  splitting: true,
  treeshake: true,
  sourcemap: true,
  external: ['react', 'react-dom'],
  banner: { js: '"use client";' },
  outDir: 'dist',
  async onSuccess() {
    await cp('src/styles/styles.css', 'dist/styles.css')
  },
})
