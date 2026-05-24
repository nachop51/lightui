import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const componentGroup = z.enum([
  'layout',
  'buttons',
  'forms',
  'date-time',
  'overlays',
  'navigation',
  'feedback',
  'data',
])

const components = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/components' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    group: componentGroup,
    subpath: z.string(),
    status: z.enum(['stable', 'beta', 'experimental']).default('stable'),
    sourceUrl: z.string().optional(),
  }),
})

const docs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(100),
  }),
})

export const collections = { components, docs }
