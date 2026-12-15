/**
 * Site-wide settings. Edit this file to change identity, links and categories.
 * Text shown to readers lives in `src/i18n/ui.ts`.
 */
export const site = {
  name: 'marcelog',
  url: 'https://marcelog.dev.br',
  author: {
    name: 'Marcelo Alves',
    initials: 'MA',
    // Optional: put a square image in `public/` (e.g. /avatar.jpg) and set its path here.
    avatar: null as string | null,
  },
  links: {
    github: 'https://github.com/MarceloData',
    linkedin: 'https://www.linkedin.com/in/marcelo-renato-alves/',
    repo: 'https://github.com/MarceloData/marcelog',
  },
  stack: [
    'Apache Spark · Databricks',
    'Hadoop · Hive',
    'Kafka · NiFi',
    'Python',
    'Java · Quarkus',
    'Go · Gin',
    'SQL · PostgreSQL',
    'React',
    'Docker · Kubernetes',
    'Argo CD · GitOps',
    'CI/CD · GitHub Actions',
    'Grafana · OpenTelemetry',
    'DevOps · SRE',
  ],
} as const;

export type CategoryId =
  'data' | 'backend' | 'frontend' | 'architecture' | 'devops-sre' | 'math' | 'security' | 'career';

export interface Category {
  id: CategoryId;
  glyph: string;
  label: { pt: string; en: string };
  description: { pt: string; en: string };
}

/** Order here is the order shown in chips and the category grid. */
export const categories: readonly Category[] = [
  {
    id: 'data',
    glyph: 'SQL',
    label: { pt: 'Dados', en: 'Data' },
    description: {
      pt: 'Engenharia de dados, PostgreSQL, modelagem e análise.',
      en: 'Data engineering, PostgreSQL, modeling and analytics.',
    },
  },
  {
    id: 'backend',
    glyph: '{ }',
    label: { pt: 'Backend', en: 'Backend' },
    description: {
      pt: 'APIs, .NET, mensageria e jobs.',
      en: 'APIs, .NET, messaging and jobs.',
    },
  },
  {
    id: 'frontend',
    glyph: '</>',
    label: { pt: 'Frontend', en: 'Frontend' },
    description: {
      pt: 'React, TypeScript e acessibilidade.',
      en: 'React, TypeScript and accessibility.',
    },
  },
  {
    id: 'architecture',
    glyph: '=>',
    label: { pt: 'Arquitetura', en: 'Architecture' },
    description: {
      pt: 'Módulos, limites, ADRs e trade-offs.',
      en: 'Modules, boundaries, ADRs and trade-offs.',
    },
  },
  {
    id: 'devops-sre',
    glyph: '$_',
    label: { pt: 'DevOps & SRE', en: 'DevOps & SRE' },
    description: {
      pt: 'Kubernetes, GitOps, observabilidade e confiabilidade.',
      en: 'Kubernetes, GitOps, observability and reliability.',
    },
  },
  {
    id: 'math',
    glyph: 'λ',
    label: { pt: 'Exatas', en: 'Math' },
    description: {
      pt: 'Matemática, estatística e computação numérica.',
      en: 'Mathematics, statistics and numerical computing.',
    },
  },
  {
    id: 'security',
    glyph: '#',
    label: { pt: 'Segurança', en: 'Security' },
    description: {
      pt: 'Autenticação, LGPD e boas práticas.',
      en: 'Authentication, privacy and good practices.',
    },
  },
  {
    id: 'career',
    glyph: '↗',
    label: { pt: 'Carreira', en: 'Career' },
    description: {
      pt: 'Times, revisão de código e liderança.',
      en: 'Teams, code review and leadership.',
    },
  },
];

export const categoryIds = categories.map((c) => c.id) as [CategoryId, ...CategoryId[]];

export function getCategory(id: CategoryId): Category {
  const category = categories.find((c) => c.id === id);
  if (!category) throw new Error(`Unknown category: ${id}`);
  return category;
}
