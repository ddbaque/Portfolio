import { type CollectionEntry, getCollection } from 'astro:content';
import { topicIds, topics } from './topics';

/** Every post, newest first. */
export async function getPosts() {
	const posts = await getCollection('blog');
	return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** Topics with at least one post, in the order they are defined. */
export function getUsedTopics(posts: CollectionEntry<'blog'>[]) {
	return topicIds
		.map((id) => ({ id, ...topics[id], count: posts.filter(({ data }) => data.topics.includes(id)).length }))
		.filter(({ count }) => count > 0);
}
