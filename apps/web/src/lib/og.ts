/**
 * Social preview images (1200×630 PNG) rendered at build time with Satori + resvg.
 * LinkedIn, X and messengers read them from `og:image`.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { site } from '../site.config';

// Light theme ("Azul Claro") colors.
const C = {
  bg: '#F5F8FC',
  surface: '#FFFFFF',
  line: '#DCE4EE',
  heading: '#14243A',
  muted: '#4A5B72',
  subtle: '#5B6B80',
  accent: '#3B6FB6',
};

type Node = { type: string; props: Record<string, unknown> };
type Child = Node | string | null | false;

function h(type: string, style: Record<string, unknown>, ...children: Child[]): Node {
  const kids = children.filter((c): c is Node | string => Boolean(c));
  return { type, props: { style: { display: 'flex', ...style }, children: kids } };
}

// Fonts are read from node_modules relative to apps/web (the build's working directory).
const fontDir = (pkg: string) => join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files');
let fontsPromise: ReturnType<typeof loadFonts> | undefined;

async function loadFonts() {
  const [display, sans, mono] = await Promise.all([
    readFile(join(fontDir('space-grotesk'), 'space-grotesk-latin-700-normal.woff2')),
    readFile(join(fontDir('inter'), 'inter-latin-500-normal.woff2')),
    readFile(join(fontDir('jetbrains-mono'), 'jetbrains-mono-latin-500-normal.woff2')),
  ]);
  return [
    { name: 'Space Grotesk', data: display, weight: 700 as const, style: 'normal' as const },
    { name: 'Inter', data: sans, weight: 500 as const, style: 'normal' as const },
    { name: 'JetBrains Mono', data: mono, weight: 500 as const, style: 'normal' as const },
  ];
}

export interface OgInput {
  kicker: string;
  title: string;
  footer: string;
}

export async function renderOgImage({ kicker, title, footer }: OgInput): Promise<Uint8Array> {
  fontsPromise ??= loadFonts();
  const fonts = await fontsPromise;
  const titleSize = title.length > 70 ? 56 : title.length > 40 ? 66 : 78;
  const domain = new URL(site.url).host;

  const tree = h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px',
      backgroundColor: C.bg,
      fontFamily: 'Inter',
    },
    h(
      'div',
      { alignItems: 'center', gap: 16 },
      h('div', { width: 16, height: 30, backgroundColor: C.accent }),
      h(
        'div',
        { fontFamily: 'Space Grotesk', fontSize: 34, color: C.heading, letterSpacing: -1 },
        site.name,
      ),
    ),
    h(
      'div',
      { flexDirection: 'column', gap: 24 },
      h('div', { fontFamily: 'JetBrains Mono', fontSize: 26, color: C.accent }, kicker),
      h(
        'div',
        {
          fontFamily: 'Space Grotesk',
          fontSize: titleSize,
          lineHeight: 1.05,
          letterSpacing: -2,
          color: C.heading,
        },
        title,
      ),
    ),
    h(
      'div',
      {
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: `2px solid ${C.line}`,
        paddingTop: 28,
        fontFamily: 'JetBrains Mono',
        fontSize: 24,
        color: C.subtle,
      },
      h('div', {}, footer),
      h('div', { color: C.accent }, domain),
    ),
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts,
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

export function pngResponse(png: Uint8Array): Response {
  return new Response(png as BodyInit, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
