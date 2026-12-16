// Checks the built site before it is published: run after `pnpm build`.
//   node scripts/check-site.mjs
// Fails on a broken internal link (href/src in any page, hreflang alternates included) and warns
// when a post exists in only one language. External links are not fetched: that would make the
// build depend on other sites being up.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'apps/web/dist');
const posts = join(root, 'content/posts');
const site = 'https://marcelog.dev.br';
const github = Boolean(process.env.GITHUB_ACTIONS);

if (!existsSync(dist)) {
  console.error('apps/web/dist not found: run `pnpm build` first.');
  process.exit(2);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const resolves = (url) => {
  const path = decodeURIComponent(url.split(/[?#]/)[0]);
  if (path === '/') return true; // nginx redirects / by Accept-Language
  const target = join(dist, path);
  return (
    (existsSync(target) && statSync(target).isFile()) ||
    existsSync(join(target, 'index.html')) ||
    existsSync(`${target}.html`)
  );
};

const broken = [];
const pages = walk(dist).filter((file) => file.endsWith('.html'));
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    const url = raw.startsWith(site) ? raw.slice(site.length) || '/' : raw;
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    if (!resolves(url)) broken.push(`${relative(dist, page)}: ${attr}="${raw}"`);
  }
}

const untranslated = readdirSync(posts)
  .filter((slug) => statSync(join(posts, slug)).isDirectory())
  .map((slug) => {
    const files = readdirSync(join(posts, slug));
    const missing = ['pt', 'en'].filter((lang) => !files.some((f) => f.startsWith(`${lang}.`)));
    return missing.length ? `${slug}: no ${missing.join(', ')} version` : null;
  })
  .filter(Boolean);

for (const item of untranslated) {
  console.log(
    github ? `::warning::untranslated post ${item}` : `warning: untranslated post ${item}`,
  );
}
for (const item of broken) {
  console.log(github ? `::error::broken link ${item}` : `error: broken link ${item}`);
}
console.log(
  `${pages.length} pages checked, ${broken.length} broken internal link(s), ` +
    `${untranslated.length} untranslated post(s).`,
);
process.exit(broken.length ? 1 : 0);
