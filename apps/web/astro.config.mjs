// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import expressiveCode from 'astro-expressive-code';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

/** @typedef {NonNullable<Parameters<ReturnType<typeof fontProviders.local>['resolveFont']>[0]['options']>} LocalOptions */

/**
 * Self-hosted variable font, Latin subset only (it covers Portuguese and English): one file per family.
 * The weight range is the one the design uses; text asking for less or more gets the nearest end.
 * @param {string} name @param {string} pkg @param {`--${string}`} cssVariable
 * @param {`${number} ${number}`} weight @param {string[]} fallbacks
 * @param {[string, ...string[]]} [symbols] unicode ranges to take from the "extra" subset, fetched on demand
 */
const font = (name, pkg, cssVariable, weight, fallbacks, symbols) => {
  /** @param {string} subset @returns {LocalOptions['variants'][0]} */
  const variant = (subset) => ({
    weight,
    style: 'normal',
    display: 'swap',
    src: [`./node_modules/@fontsource-variable/${pkg}/files/${pkg}-${subset}-wght-normal.woff2`],
  });
  /** @type {LocalOptions} */
  const options = { variants: [variant('latin')] };
  if (symbols) options.variants.push({ ...variant('extra'), unicodeRange: symbols });
  return { provider: fontProviders.local(), name, cssVariable, fallbacks, options };
};

export default defineConfig({
  site: 'https://marcelog.dev.br',
  trailingSlash: 'ignore',
  // Styles go inside the HTML: a visit from a shared link renders without a second round trip.
  build: { format: 'directory', inlineStylesheets: 'always' },
  fonts: [
    font('Inter', 'inter', '--font-inter', '400 600', ['sans-serif']),
    font('Space Grotesk', 'space-grotesk', '--font-space-grotesk', '500 700', ['sans-serif']),
    font(
      'JetBrains Mono',
      'jetbrains-mono',
      '--font-jetbrains-mono',
      '400 500',
      ['monospace'],
      ['U+2190-21FF', 'U+2580-259F'],
    ),
  ],
  markdown: {
    // remark/rehype pipeline (instead of the default Sätteri) for KaTeX math support.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        rehypeKatex,
        // Links to other sites open in a new tab, so readers keep the article open.
        [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
      ],
    }),
  },
  integrations: [
    // Must come before mdx() so code blocks inside MDX are handled too.
    expressiveCode({
      themes: ['github-light', 'github-dark'],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
      styleOverrides: {
        borderRadius: '14px',
        codeFontFamily: 'var(--font-mono)',
        codeFontSize: '0.9rem',
        uiFontFamily: 'var(--font-mono)',
        borderColor: 'var(--c-line)',
        frames: {
          shadowColor: 'transparent',
          editorActiveTabIndicatorTopColor: 'var(--c-accent)',
        },
      },
    }),
    mdx(),
    sitemap({
      filter: (page) => !/\/og\//.test(page) && new URL(page).pathname !== '/',
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    ssr: { external: ['@resvg/resvg-js'] },
    optimizeDeps: { exclude: ['@resvg/resvg-js'] },
  },
});
