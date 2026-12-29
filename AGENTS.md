## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Blog topics

Topics are defined once, in `src/data/topics.ts`, and posts reference them by id in `topics` (optional, three at most).

- Read the existing topics first and reuse whichever fits, even if the wording is not exact.
- Add a topic only when the post's main subject fits none of them and more posts about it are likely. Never add synonyms, plurals or a topic for a passing mention.
- A post may have no topics. Do not force one.
- Filters, topic pages, RSS and structured data update on their own. Topic pages stay `noindex` until they reach `minPostsToIndexTopic` posts.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
