/**
 * The only place where blog topics are defined. Posts reference them by id, so a topic that
 * is not listed here fails the build. Reuse an existing one before adding another.
 */
const definitions = {
	profesion: {
		label: 'Profesión',
		description: 'Cómo cambia el oficio de desarrollar software y qué aprendo al ejercerlo.',
	},
	ia: {
		label: 'IA',
		description: 'Cómo la inteligencia artificial afecta a la manera de construir software.',
	},
	producto: {
		label: 'Producto',
		description: 'Entender qué necesitan los usuarios y los clientes antes de construir nada.',
	},
} satisfies Record<string, { label: string; description: string }>;

export type TopicId = keyof typeof definitions;

export const topics: Record<TopicId, { label: string; description: string }> = definitions;
export const topicIds = Object.keys(definitions) as [TopicId, ...TopicId[]];

/** Topic pages with fewer posts stay out of search engines: they add nothing over the blog index. */
export const minPostsToIndexTopic = 3;

const normalize = (text: string) =>
	text
		.normalize('NFD')
		.replace(/[^a-z0-9]/gi, '')
		.toLowerCase();

const seen = new Map<string, string>();
for (const id of topicIds) {
	if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`Topic id "${id}" must be lowercase kebab-case.`);
	for (const key of new Set([normalize(id), normalize(topics[id].label)])) {
		const existing = seen.get(key);
		if (existing) throw new Error(`Topic "${id}" duplicates "${existing}". Reuse the existing one.`);
		seen.set(key, id);
	}
}
