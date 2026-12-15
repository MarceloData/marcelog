import type { APIRoute, GetStaticPaths } from 'astro';
import { formatDate, useTranslations } from '../../../i18n/ui';
import { pngResponse, renderOgImage } from '../../../lib/og';
import { getAllPosts, type Post } from '../../../lib/posts';
import { getCategory, site } from '../../../site.config';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPosts();
  return posts.map((post) => ({ params: { lang: post.lang, slug: post.slug }, props: { post } }));
};

export const GET: APIRoute<{ post: Post }> = async ({ props }) => {
  const { post } = props;
  const t = useTranslations(post.lang);
  const category = getCategory(post.entry.data.category);
  const png = await renderOgImage({
    kicker: `// ${category.label[post.lang].toLowerCase()}`,
    title: post.entry.data.title,
    footer: `${site.author.name} · ${formatDate(post.entry.data.date, post.lang)} · ${t('post.minutes', { n: post.minutes })}`,
  });
  return pngResponse(png);
};
