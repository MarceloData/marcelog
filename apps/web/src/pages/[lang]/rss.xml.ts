import rss from '@astrojs/rss';
import type { APIRoute, GetStaticPaths } from 'astro';
import { langTag, locales, useTranslations, type Lang } from '../../i18n/ui';
import { getPosts } from '../../lib/posts';
import { getCategory, site } from '../../site.config';

export const getStaticPaths: GetStaticPaths = () => locales.map((lang) => ({ params: { lang } }));

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const t = useTranslations(lang);
  const posts = await getPosts(lang);

  return rss({
    title: `${site.name} · ${t('site.tagline')}`,
    description: t('site.description'),
    site: site.url,
    items: posts.map((post) => ({
      title: post.entry.data.title,
      description: post.entry.data.description,
      pubDate: post.entry.data.date,
      link: post.url,
      categories: [getCategory(post.entry.data.category).label[lang], ...post.entry.data.tags],
      author: site.author.name,
    })),
    customData: `<language>${langTag[lang]}</language>`,
  });
};
