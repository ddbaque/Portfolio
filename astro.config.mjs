// @ts-check

import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const postsDirectory = new URL('./src/content/blog/', import.meta.url);

/** Last modification date of each post, keyed by its public path. */
const postDates = new Map(
	readdirSync(postsDirectory)
		.filter((file) => /\.mdx?$/.test(file))
		.flatMap((file) => {
			const frontmatter = readFileSync(new URL(file, postsDirectory), 'utf8').split('---')[1] ?? '';
			const date = frontmatter.match(/^updatedDate:\s*(.+)$/m)?.[1] ?? frontmatter.match(/^pubDate:\s*(.+)$/m)?.[1];
			if (!date) return [];
			const lastmod = new Date(date.trim().replace(/^['"]|['"]$/g, '')).toISOString();
			return [[`/es/blog/${file.replace(/\.mdx?$/, '')}/`, lastmod]];
		}),
);

// https://astro.build/config
export default defineConfig({
	site: 'https://ddbaque.dev',
	integrations: [
		mdx(),
		sitemap({
			serialize(item) {
				const lastmod = postDates.get(new URL(item.url).pathname);
				return lastmod ? { ...item, lastmod } : item;
			},
		}),
	],
	markdown: {
		shikiConfig: {
			themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
			defaultColor: 'light-dark()',
		},
	},
	redirects: {
		'/es': '/',
	},
	i18n: {
		locales: ['es', 'en', 'ca'],
		defaultLocale: 'es',
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
});
