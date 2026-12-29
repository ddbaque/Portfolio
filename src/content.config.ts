import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicIds } from './data/topics';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			// Optional: only ids from src/data/topics.ts
			topics: z
				.array(z.enum(topicIds))
				.max(3)
				.refine((ids) => new Set(ids).size === ids.length, 'Repeated topic')
				.default([]),
			heroImage: z.optional(image()),
			// Describe the image unless it is purely decorative
			heroAlt: z.string().default(''),
		}),
});

export const collections = { blog };
