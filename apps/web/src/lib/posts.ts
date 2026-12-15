import { getCollection, type CollectionEntry } from 'astro:content';
import { isLang, localePath, type Lang } from '../i18n/ui';

export interface Post {
  entry: CollectionEntry<'posts'>;
  lang: Lang;
  /** Folder name; shared by all translations of the same article. */
  key: string;
  slug: string;
  url: string;
  minutes: number;
}

const WORDS_PER_MINUTE = 220;

function readingMinutes(body: string | undefined): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, ' ') // code blocks are skimmed, not read
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~[\]()!-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function toPost(entry: CollectionEntry<'posts'>): Post {
  const [key, lang] = entry.id.split('/');
  if (!key || !isLang(lang)) {
    throw new Error(`Post "${entry.id}" must live at content/posts/<folder>/<pt|en>.mdx`);
  }
  const slug = entry.data.slug ?? key;
  return {
    entry,
    lang,
    key,
    slug,
    url: localePath(lang, `posts/${slug}`),
    minutes: readingMinutes(entry.body),
  };
}

let cache: Post[] | undefined;

/** All publishable posts, newest first. Drafts are visible only in `astro dev`. */
export async function getAllPosts(): Promise<Post[]> {
  if (!cache) {
    const entries = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
    cache = entries
      .map(toPost)
      .sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
    assertUniqueSlugs(cache);
  }
  return cache;
}

function assertUniqueSlugs(posts: Post[]): void {
  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.url)) throw new Error(`Duplicate post URL: ${post.url}`);
    seen.add(post.url);
  }
}

export async function getPosts(lang: Lang): Promise<Post[]> {
  return (await getAllPosts()).filter((p) => p.lang === lang);
}

/** The same article in the other languages, keyed by language. */
export async function getTranslations(post: Post): Promise<Partial<Record<Lang, Post>>> {
  const all = await getAllPosts();
  const result: Partial<Record<Lang, Post>> = {};
  for (const p of all) if (p.key === post.key) result[p.lang] = p;
  return result;
}

export function pickFeatured(posts: Post[]): Post | undefined {
  return posts.find((p) => p.entry.data.featured) ?? posts[0];
}

/** Same category first, then most recent; never the post itself. */
export function relatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const others = posts.filter((p) => p.url !== post.url);
  const sameCategory = others.filter((p) => p.entry.data.category === post.entry.data.category);
  const rest = others.filter((p) => p.entry.data.category !== post.entry.data.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function groupByYear(posts: Post[]): [number, Post[]][] {
  const groups = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.entry.data.date.getUTCFullYear();
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups.entries()].sort(([a], [b]) => b - a);
}
