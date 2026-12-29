// @ts-check

import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { minPostsToIndexTopic } from './src/data/topics.ts';

const postsDirectory = new URL('./src/content/blog/', import.meta.url);

const posts = readdirSync(postsDirectory)
	.filter((file) => /\.mdx?$/.test(file))
	.map((file) => ({
		path: `/es/blog/${file.replace(/\.mdx?$/, '')}/`,
		frontmatter: readFileSync(new URL(file, postsDirectory), 'utf8').split('---')[1] ?? '',
	}));

/** Last modification date of each post, keyed by its public path. */
const postDates = new Map(
	posts.flatMap(({ path, frontmatter }) => {
		const date = frontmatter.match(/^updatedDate:\s*(.+)$/m)?.[1] ?? frontmatter.match(/^pubDate:\s*(.+)$/m)?.[1];
		return date ? [[path, new Date(date.trim().replace(/^['"]|['"]$/g, '')).toISOString()]] : [];
	}),
);

/** Matches the noindex rule of topic pages, which must not be listed in the sitemap either. */
const isIndexable = (/** @type {string} */ url) => {
	const topic = new URL(url).pathname.match(/^\/es\/blog\/tema\/([^/]+)\//)?.[1];
	if (!topic) return true;
	const count = posts.filter(({ frontmatter }) => {
		const value = frontmatter.match(/^topics:(.*(?:\n[ \t-].*)*)/m)?.[1] ?? '';
		return value.match(/[a-z0-9]+(?:-[a-z0-9]+)*/g)?.includes(topic);
	}).length;
	return count >= minPostsToIndexTopic;
};

// https://astro.build/config
export default defineConfig({
	site: 'https://ddbaque.dev',
	integrations: [
		mdx(),
		sitemap({
			filter: isIndexable,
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
