import { defineConfig } from 'astro/config'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

const here = dirname(fileURLToPath(import.meta.url))
const lib = resolve(here, '..')

export default defineConfig({
  site: 'https://lightui.dev',
  output: 'static',
  integrations: [react(), mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        { find: /^lightui\/styles\.css$/, replacement: resolve(lib, 'src/styles/styles.css') },
        { find: /^lightui\/provider$/, replacement: resolve(lib, 'src/provider/index.ts') },
        { find: /^lightui\/([^/]+)$/, replacement: resolve(lib, 'src/components/$1/index.ts') },
        { find: /^lightui$/, replacement: resolve(lib, 'src/index.ts') },
      ],
      // Single React copy — docs/node_modules has its own, lightui sources
      // resolve to the repo root's node_modules. Force both to docs's copy.
      dedupe: ['react', 'react-dom'],
    },
    ssr: {
      // Force ESM bundling for everything LightUI imports that would
      // otherwise crash Astro's SSR (Radix CJS, RAC dual builds, etc.).
      noExternal: [
        /^@radix-ui\//,
        /^react-aria/,
        /^react-stately/,
        /^@react-aria\//,
        /^@react-stately\//,
        /^@react-types\//,
        /^@internationalized\//,
        'cmdk',
        'vaul',
        'sonner',
        'tailwind-variants',
        'tailwind-merge',
        'clsx',
      ],
    },
    // Pre-bundle to avoid CJS/ESM mismatches on first visit.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client'],
    },
  },
  markdown: {
    syntaxHighlight: false,
  },
})
