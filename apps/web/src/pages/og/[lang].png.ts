import type { APIRoute, GetStaticPaths } from 'astro';
import { locales, useTranslations, type Lang } from '../../i18n/ui';
import { pngResponse, renderOgImage } from '../../lib/og';
import { site } from '../../site.config';

export const getStaticPaths: GetStaticPaths = () => locales.map((lang) => ({ params: { lang } }));

/** Default social image for pages that are not articles. */
export const GET: APIRoute = async ({ params }) => {
  const t = useTranslations(params.lang as Lang);
  const png = await renderOgImage({
    kicker: t('home.kicker'),
    title: `${t('home.title')} ${t('home.titleAccent')}`,
    footer: site.author.name,
  });
  return pngResponse(png);
};
