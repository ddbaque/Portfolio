import { getCollection } from 'astro:content';

/** Every post, newest first. */
export async function getPosts() {
	const posts = await getCollection('blog');
	return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}
