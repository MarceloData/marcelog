export const locales = ['pt', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'pt';

/** BCP 47 tags used in <html lang>, hreflang, RSS and date formatting. */
export const langTag: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
export const langName: Record<Lang, string> = { pt: 'Português', en: 'English' };

export function isLang(value: string | undefined): value is Lang {
  return locales.includes(value as Lang);
}

export function otherLang(lang: Lang): Lang {
  return lang === 'pt' ? 'en' : 'pt';
}

const pt = {
  'site.tagline': 'engenharia, dados, sistemas e exatas',
  'site.description':
    'Blog de Marcelo Alves sobre engenharia de software, dados, DevOps, SRE e exatas.',

  'nav.main': 'Principal',
  'nav.articles': 'Artigos',
  'nav.categories': 'Categorias',
  'nav.about': 'Sobre',
  'nav.search': 'Buscar',
  'nav.skip': 'Pular para o conteúdo',
  'nav.footer': 'Rodapé',
  'nav.breadcrumb': 'Trilha',

  'theme.toggle': 'Alternar tema claro/escuro',
  'lang.switch': 'Read in English',
  'lang.switchShort': 'EN',

  'home.kicker': '// engenharia, dados, sistemas e exatas',
  'home.title': 'Código, sistemas e o que aprendi',
  'home.titleAccent': 'no caminho.',
  'home.lead':
    'Artigos práticos sobre dados, desenvolvimento de software, DevOps, SRE e exatas, escritos por quem coloca sistemas em produção.',
  'home.ctaPrimary': 'Ler os artigos',
  'home.ctaSecondary': 'Seguir no LinkedIn',
  'home.explore': 'Explorar:',
  'home.all': 'Tudo',
  'home.latest': 'Últimos artigos',
  'home.viewArchive': 'Ver arquivo completo →',
  'home.empty': 'Nenhum artigo publicado ainda.',

  'post.featured': 'Em destaque',
  'post.read': 'Ler artigo',
  'post.minutes': '{n} min',
  'post.minutesLong': '{n} min de leitura',
  'post.updated': 'Atualizado em {date}',
  'post.toc': 'Neste artigo',
  'post.toc.label': 'Sumário',
  'post.writtenBy': 'Escrito por',
  'post.aboutMe': 'Sobre mim',
  'post.readAlso': 'Leia também',
  'post.copyLink': 'Copiar link',
  'post.linkCopied': 'Link copiado',
  'post.shareLinkedIn': 'Compartilhar no LinkedIn',
  'post.translation': 'Este artigo também está disponível em inglês.',
  'post.draft': 'Rascunho: não aparece no build de produção.',

  'archive.kicker': '$ ls ./artigos',
  'archive.title': 'Arquivo',
  'archive.lead': 'Tudo o que já foi publicado, por tema ou em ordem cronológica.',
  'archive.search': 'Buscar artigos',
  'archive.searchPlaceholder': 'Buscar por título, tema ou tecnologia…',
  'archive.categories': 'Categorias',
  'archive.all': 'Todos os artigos',
  'archive.sort': 'Ordenação',
  'archive.newest': 'Mais recentes',
  'archive.oldest': 'Mais antigos',
  'archive.noResults': 'Nenhum artigo encontrado.',
  'archive.count': '{n} artigos',

  'category.kicker': '$ ls ./artigos/{id}',
  'category.back': '← Todas as categorias',

  'follow.kicker': '> follow',
  'follow.title': 'Acompanhe os próximos artigos.',
  'follow.lead': 'Novos posts saem no RSS e são divulgados no LinkedIn.',

  'about.kicker': '$ whoami',
  'about.hello': 'Olá, eu sou',
  'about.role':
    'Engenheiro de dados de dia, SRE de garagem à noite. Meu expediente é Spark, Hadoop e Hive: pipelines que movem terabytes e só chamam atenção quando atrasam. Fora dele, viro dev full stack e operador do meu próprio cluster.',
  'about.bio':
    'Big data é o meu dia a dia (o @MarceloData do GitHub entrega). Nas horas vagas, a curiosidade desce a pilha: construo aplicações full stack, como uma plataforma financeira onde dinheiro é decimal, nunca float, e mantenho em casa um cluster k3s com GitOps, Vault e mais painéis no Grafana do que seria socialmente aceitável. Este blog é o diário de bordo: o que funcionou, o que quebrou em produção e a matemática que explica os dois casos.',
  'about.what': 'O que você encontra aqui',
  'about.what1.title': 'Guias práticos',
  'about.what1.text': 'Passo a passo com código real, do problema à solução em produção.',
  'about.what2.title': 'Decisões de arquitetura',
  'about.what2.text': 'Trade-offs explicados: o que escolhi, o que descartei e por quê.',
  'about.what3.title': 'Exatas aplicadas',
  'about.what3.text': 'Matemática e estatística a serviço de sistemas e dados de verdade.',
  'about.stackKicker': 'cat stack.txt',
  'about.stack': 'Ferramentas do dia a dia',
  'about.stackLead': 'O que uso para construir e operar sistemas.',
  'about.talk': 'Vamos conversar?',
  'about.talkLead': 'Palestras, consultoria ou só trocar ideia sobre um problema difícil.',
  'about.talkCta': 'Falar no LinkedIn',

  'footer.rights': '© {year} {name}. Código MIT · Textos CC BY-NC-SA 4.0',

  '404.title': 'Página não encontrada',
  '404.lead': 'O endereço não existe ou foi movido.',
  '404.back': 'Voltar ao início',
} as const;

export type UiKey = keyof typeof pt;

const en: Record<UiKey, string> = {
  'site.tagline': 'engineering, data, systems & math',
  'site.description': "Marcelo Alves's blog on software engineering, data, DevOps, SRE and math.",

  'nav.main': 'Main',
  'nav.articles': 'Articles',
  'nav.categories': 'Categories',
  'nav.about': 'About',
  'nav.search': 'Search',
  'nav.skip': 'Skip to content',
  'nav.footer': 'Footer',
  'nav.breadcrumb': 'Breadcrumb',

  'theme.toggle': 'Toggle light/dark theme',
  'lang.switch': 'Ler em português',
  'lang.switchShort': 'PT',

  'home.kicker': '// engineering, data, systems & math',
  'home.title': 'Code, systems and what I learned',
  'home.titleAccent': 'along the way.',
  'home.lead':
    'Hands-on articles about data, software development, DevOps, SRE and math, written by someone who puts systems into production.',
  'home.ctaPrimary': 'Read the articles',
  'home.ctaSecondary': 'Follow on LinkedIn',
  'home.explore': 'Explore:',
  'home.all': 'All',
  'home.latest': 'Latest articles',
  'home.viewArchive': 'Full archive →',
  'home.empty': 'No articles published yet.',

  'post.featured': 'Featured',
  'post.read': 'Read article',
  'post.minutes': '{n} min',
  'post.minutesLong': '{n} min read',
  'post.updated': 'Updated on {date}',
  'post.toc': 'In this article',
  'post.toc.label': 'Table of contents',
  'post.writtenBy': 'Written by',
  'post.aboutMe': 'About me',
  'post.readAlso': 'Read next',
  'post.copyLink': 'Copy link',
  'post.linkCopied': 'Link copied',
  'post.shareLinkedIn': 'Share on LinkedIn',
  'post.translation': 'This article is also available in Portuguese.',
  'post.draft': 'Draft: excluded from production builds.',

  'archive.kicker': '$ ls ./posts',
  'archive.title': 'Archive',
  'archive.lead': 'Everything published so far, by topic or in chronological order.',
  'archive.search': 'Search articles',
  'archive.searchPlaceholder': 'Search by title, topic or technology…',
  'archive.categories': 'Categories',
  'archive.all': 'All articles',
  'archive.sort': 'Sort order',
  'archive.newest': 'Newest',
  'archive.oldest': 'Oldest',
  'archive.noResults': 'No articles found.',
  'archive.count': '{n} articles',

  'category.kicker': '$ ls ./posts/{id}',
  'category.back': '← All categories',

  'follow.kicker': '> follow',
  'follow.title': 'Get the next articles.',
  'follow.lead': 'New posts go out on RSS and get announced on LinkedIn.',

  'about.kicker': '$ whoami',
  'about.hello': "Hi, I'm",
  'about.role':
    'Data engineer by day, garage SRE by night. My day job is Spark, Hadoop and Hive: pipelines that move terabytes and only get noticed when they run late. After hours I turn into a full-stack dev and the operator of my own cluster.',
  'about.bio':
    'Big data is my day-to-day (the @MarceloData GitHub handle gives it away). In my spare time, curiosity goes down the stack: I build full-stack apps, like a financial platform where money is a decimal and never a float, and run a k3s cluster at home with GitOps, Vault and more Grafana dashboards than is socially acceptable. This blog is the logbook: what worked, what broke in production and the math that explains both.',
  'about.what': "What you'll find here",
  'about.what1.title': 'Hands-on guides',
  'about.what1.text': 'Step by step with real code, from the problem to a production solution.',
  'about.what2.title': 'Architecture decisions',
  'about.what2.text': 'Trade-offs explained: what I chose, what I dropped and why.',
  'about.what3.title': 'Applied math',
  'about.what3.text': 'Mathematics and statistics in service of real systems and data.',
  'about.stackKicker': 'cat stack.txt',
  'about.stack': 'Everyday tools',
  'about.stackLead': 'What I use to build and run systems.',
  'about.talk': "Let's talk?",
  'about.talkLead': 'Talks, consulting or just trading ideas about a hard problem.',
  'about.talkCta': 'Reach out on LinkedIn',

  'footer.rights': '© {year} {name}. Code MIT · Text CC BY-NC-SA 4.0',

  '404.title': 'Page not found',
  '404.lead': 'This address does not exist or has moved.',
  '404.back': 'Back to home',
};

const dictionaries: Record<Lang, Record<UiKey, string>> = { pt, en };

export function useTranslations(lang: Lang) {
  return function t(key: UiKey, vars: Record<string, string | number> = {}): string {
    let text = dictionaries[lang][key];
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  };
}

export function formatDate(date: Date, lang: Lang, style: 'long' | 'short' = 'long'): string {
  return new Intl.DateTimeFormat(langTag[lang], {
    day: '2-digit',
    month: style === 'long' ? 'short' : '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** Paths are always `/{lang}/...` with a trailing slash. */
export function localePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}
