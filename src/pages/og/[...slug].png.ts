import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import satori from 'satori';
import sharp from 'sharp';
import { shareImageSize } from '../../data/site';

interface Props {
	title: string;
	label: string;
}

const loadFont = (weight: 400 | 600) =>
	readFile(
		join(process.cwd(), `node_modules/@fontsource/azeret-mono/files/azeret-mono-latin-${weight}-normal.woff`),
	);

export async function getStaticPaths() {
	const posts = await getCollection('blog');
	return [
		{ params: { slug: 'david-baque' }, props: { title: 'David Baque', label: 'Tech Lead · Go · TypeScript' } },
		...posts.map((post) => ({
			params: { slug: `blog/${post.id}` },
			props: { title: post.data.title, label: 'Blog de David Baque' },
		})),
	];
}

export const GET: APIRoute<Props> = async ({ props }) => {
	const [regular, semibold] = await Promise.all([loadFont(400), loadFont(600)]);
	const text = (children: string, style: Record<string, string | number>) => ({
		type: 'div',
		props: { style, children },
	});
	const card = {
		type: 'div',
		props: {
			style: {
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				width: '100%',
				height: '100%',
				padding: 72,
				background: '#0d1014',
				borderLeft: '16px solid #7c8cff',
				fontFamily: 'Azeret Mono',
			},
			children: [
				text(props.label, { color: '#7c8cff', fontSize: 30 }),
				text(props.title, {
					color: '#edefea',
					fontSize: props.title.length > 60 ? 54 : 68,
					fontWeight: 600,
					letterSpacing: -2,
					// Satori measures lines shorter than it draws them; leave room so they never get cut.
					maxWidth: 900,
					lineHeight: 1.2,
				}),
				text('ddbaque.dev', { color: '#a7aeb4', fontSize: 30 }),
			],
		},
	};
	const svg = await satori(card as unknown as Parameters<typeof satori>[0], {
		...shareImageSize,
		fonts: [
			{ name: 'Azeret Mono', data: regular, weight: 400 },
			{ name: 'Azeret Mono', data: semibold, weight: 600 },
		],
	});
	const png = await sharp(Buffer.from(svg)).png().toBuffer();
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
