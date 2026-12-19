// Frontmatter schemas for each section. If a post's frontmatter doesn't
// match its schema, the build fails with a clear error, which catches typos early.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Fields every post shares.
const base = {
  title: z.string(),
  description: z.string().optional(), // shown in lists, RSS and link previews
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false), // drafts show in `npm run dev` but are never published
};

// General essays: payments, engineering, career, etc. Group them with tags.
const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object(base),
});

// One post per course (OMSCS and any other courses).
const learning = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/learning' }),
  schema: z.object({
    ...base,
    course: z.string(),                          // e.g. "CS 6200"
    courseName: z.string(),                      // e.g. "Graduate Introduction to Operating Systems"
    semester: z.string(),                        // e.g. "Fall 2025"
    difficulty: z.number().min(1).max(5).optional(),
    workload: z.coerce.string().optional(),      // hours per week: 15 or "20-25"
    rating: z.number().min(1).max(5).optional(),
    grade: z.string().optional(),
  }),
});

// One post per book.
const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }),
  schema: z.object({
    ...base,
    author: z.string(),
    rating: z.number().min(1).max(5).optional(),
    link: z.string().url().optional(),           // e.g. publisher or Goodreads page
  }),
});

export const collections = { writing, learning, books };
