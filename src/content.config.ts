import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  LAB_LIBRARIES,
  PLANET_STYLES,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
} from './lib/taxonomy';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        code: z.string().regex(/^PRJ-\d{2}$/),
        title: z.string(),
        summary: z.string().max(160),
        category: z.enum(PROJECT_CATEGORIES),
        status: z.enum(PROJECT_STATUSES).default('publicado'),
        featured: z.boolean().default(false),
        order: z.number().int().positive(),
        planetStyle: z.enum(PLANET_STYLES).default('geometric'),
        date: z.coerce.date(),
        stack: z.array(z.string()).min(1),
        cover: image().optional(),
        coverAlt: z.string().min(1).optional(),
        repoUrl: z.url().optional(),
        demoUrl: z.url().optional(),
      })
      .refine((data) => !data.cover || Boolean(data.coverAlt), {
        error: 'coverAlt es obligatorio cuando se define cover',
        path: ['coverAlt'],
      }),
});

const labs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/labs' }),
  schema: z.object({
    code: z.string().regex(/^LAB-\d{2}$/),
    title: z.string(),
    description: z.string().max(180),
    library: z.enum(LAB_LIBRARIES),
    focus: z.string(),
    order: z.number().int().positive(),
    date: z.coerce.date(),
  }),
});

export const collections = { projects, labs };
