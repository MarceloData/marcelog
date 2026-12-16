# marcelog

`$ tail -f marcelog`: notes on engineering, data, systems and math. A bilingual (PT-BR/EN) blog
built with Astro, served from my own k3s cluster through GitOps.

**Site:** https://marcelog.dev.br

## Stack

- [Astro 7](https://astro.build) static site with MDX content collections.
- Tailwind CSS 4, with two themes: _Azul Claro_ (light, default) and _Grafite Elétrico_ (dark).
- Expressive Code for code blocks, KaTeX for math.
- RSS per language, sitemap with `hreflang`, social cards (1200×630 PNG) generated at build time
  with Satori for LinkedIn previews.
- nginx (unprivileged, read-only root filesystem) with a strict CSP generated from the build.

## Layout

```
apps/web/            Astro site
  src/site.config.ts identity, links, categories
  src/i18n/ui.ts     every interface string, PT and EN
content/posts/       one folder per article: pt.mdx + en.mdx
deploy/              Dockerfile and nginx.conf
scripts/new-post.mjs creates a bilingual draft
```

## Writing a post

```bash
pnpm install
pnpm new-post "Título do post" --category devops-sre --en "Post title"
pnpm dev
```

This creates `content/posts/<slug>/pt.mdx` and `en.mdx` with `draft: true`. Drafts show up in
`pnpm dev` and are left out of production builds. Remove `draft: true` to publish.

Frontmatter:

| Field         | Required | Notes                                                                                     |
| ------------- | -------- | ----------------------------------------------------------------------------------------- |
| `title`       | yes      | up to 120 characters                                                                      |
| `description` | yes      | used in cards, RSS and social previews                                                    |
| `date`        | yes      | `YYYY-MM-DD`                                                                              |
| `category`    | yes      | `data`, `backend`, `frontend`, `architecture`, `devops-sre`, `math`, `security`, `career` |
| `tags`        | no       | free text, searchable in the archive                                                      |
| `slug`        | no       | URL for this language; defaults to the folder name                                        |
| `featured`    | no       | shown in the home hero                                                                    |
| `updated`     | no       | last meaningful revision                                                                  |
| `draft`       | no       | `true` keeps it out of production                                                         |

MDX extras: `$inline$` and `$$block$$` math, fenced code with `title="file.cs"` and
`ins={1-2}`/`del={3}` markers, and `<Callout type="info|warning" title="...">` without an import.
A literal dollar sign must be escaped as `\$`.

## Commands

| Command           | What it does                                                                  |
| ----------------- | ----------------------------------------------------------------------------- |
| `pnpm dev`        | dev server with drafts                                                        |
| `pnpm build`      | static build plus the nginx CSP (`apps/web/build`)                            |
| `pnpm check`      | Astro and TypeScript diagnostics                                              |
| `pnpm check:site` | broken internal links and untranslated posts in `apps/web/dist` (after build) |
| `pnpm format`     | Prettier                                                                      |
| `pnpm new-post`   | bilingual draft                                                               |

Container, as it runs in the cluster:

```bash
docker build -f deploy/Dockerfile -t marcelog .
docker run --rm --read-only --user 101:101 --tmpfs /tmp --tmpfs /var/cache/nginx \
  --tmpfs /var/run -p 8080:8080 marcelog
```

## Delivery

Every push to `master` runs secret scanning, checks and the build on GitHub-hosted runners, then
publishes `ghcr.io/marcelodata/marcelog:prod-sha.<commit>` with an SBOM, provenance and a
keyless cosign signature. The deployment repository (private) verifies that signature and opens
the promotion pull request itself; this repository holds no credential for it.

## License

Code: [MIT](LICENSE). Articles in `content/`: [CC BY-NC-SA 4.0](content/LICENSE).
