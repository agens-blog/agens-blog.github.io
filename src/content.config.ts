import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			authors: z.array(z.string()).optional(),
			// Cover shown under the title, on a warm paper background.
			heroImage: z.optional(image()),
			// Button row under the cover; `filled: true` gives a link the solid pill style.
			links: z
				.array(z.object({ label: z.string(), href: z.string(), filled: z.boolean().optional() }))
				.optional(),
			// Hide the left table of contents for short posts.
			toc: z.boolean().default(true),
			// The post is a page of its own, src/pages/blog/<post id>.astro (a project page kept in its original
			// design): this entry only lists it on the index and in the feed, and its body is not used.
			standalone: z.boolean().default(false),
		}),
});

export const collections = { blog };
