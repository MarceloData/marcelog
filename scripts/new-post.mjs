#!/usr/bin/env node
/**
 * Creates a bilingual draft:  pnpm new-post "Título do post" [--category math] [--en "English title"]
 *
 *   content/posts/<slug>/pt.mdx   (draft: true)
 *   content/posts/<slug>/en.mdx   (draft: true)
 *
 * Drafts render in `pnpm dev` and are left out of production builds. Remove `draft: true`
 * from each file to publish.
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const CATEGORIES = [
  'data',
  'backend',
  'frontend',
  'architecture',
  'devops-sre',
  'math',
  'security',
  'career',
];

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    category: { type: 'string', short: 'c', default: 'backend' },
    en: { type: 'string' },
  },
});

const title = positionals.join(' ').trim();
if (!title) {
  console.error('usage: pnpm new-post "Título do post" [--category math] [--en "English title"]');
  process.exit(1);
}
if (!CATEGORIES.includes(values.category)) {
  console.error(`unknown category "${values.category}"; use one of: ${CATEGORIES.join(', ')}`);
  process.exit(1);
}

const slugify = (text) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const slug = slugify(title);
const enTitle = values.en?.trim() || title;
const enSlug = values.en ? slugify(values.en) : undefined;
const today = new Date().toISOString().slice(0, 10);

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'content', 'posts', slug);
if (existsSync(dir)) {
  console.error(`already exists: ${dir}`);
  process.exit(1);
}

const quote = (s) => `'${s.replaceAll("'", "''")}'`;
const frontmatter = (t, lang, extra = '') => `---
title: ${quote(t)}
description: ${quote(lang === 'pt' ? 'TODO: resumo em uma frase.' : 'TODO: one-sentence summary.')}
date: ${today}
category: ${values.category}
tags: []
draft: true
${extra}---
`;

const ptBody = `Primeiro parágrafo: o problema e por que ele importa.

## Contexto

## Solução

## Conclusão
`;

const enBody = `First paragraph: the problem and why it matters.

## Context

## Solution

## Conclusion
`;

await mkdir(dir, { recursive: true });
await writeFile(join(dir, 'pt.mdx'), frontmatter(title, 'pt') + '\n' + ptBody);
await writeFile(
  join(dir, 'en.mdx'),
  frontmatter(enTitle, 'en', enSlug && enSlug !== slug ? `slug: ${enSlug}\n` : '') + '\n' + enBody,
);

console.log(`created content/posts/${slug}/pt.mdx and en.mdx (draft)`);
