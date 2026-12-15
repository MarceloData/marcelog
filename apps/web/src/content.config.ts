import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './site.config';

/**
 * Posts live at the repository root: `content/posts/<folder>/<lang>.mdx`.
 * The folder name links the translations of one article; the file name is its language.
 */
const posts = defineCollection({
  loader: glob({
    base: '../../content/posts',
    pattern: '*/{pt,en}.{md,mdx}',
    // Keep the id as "<folder>/<lang>" even when frontmatter sets a custom `slug`.
    generateId: ({ entry }) => entry.replace(/\.mdx?$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(300),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(categoryIds),
    tags: z.array(z.string()).default([]),
    /** Optional URL slug for this language; defaults to the folder name. */
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug must be kebab-case')
      .optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

export const collections = { posts };
