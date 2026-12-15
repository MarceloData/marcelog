// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import expressiveCode from 'astro-expressive-code';
import rehypeExternalLinks from 'rehype-external-links';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

export default defineConfig({
  site: 'https://marcelog.dev.br',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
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
        codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
        codeFontSize: '0.9rem',
        uiFontFamily: "'JetBrains Mono', ui-monospace, monospace",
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
