import rss from '@astrojs/rss';
import { getPosts } from '../../../data/posts';
import { ui } from '../../../i18n/ui';

export async function GET(context) {
	const posts = await getPosts();
	return rss({
		title: ui.es.blog.title,
		description: ui.es.blog.description,
		site: new URL('/es/blog/', context.site),
		customData: '<language>es</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/es/blog/${post.id}/`,
		})),
	});
}
