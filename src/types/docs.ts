export type ProjectCategory =
  | 'all'
  | 'systems'
  | 'mobile-web'
  | 'ai-security'
  | 'desktop-infra';

export interface CodeBlockData {
  label: string;
  language: string;
  code: string;
}

export interface SpecRow {
  key: string;
  value: string;
  notes?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DocSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlocks?: CodeBlockData[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  note?: {
    title: string;
    body: string;
    tone?: 'info' | 'warning';
  };
  faqs?: FaqItem[];
}

export interface ProjectDoc {
  slug: string;
  index: string;
  name: string;
  repoName: string;
  repoUrl: string;
  websiteUrl?: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: 'Active' | 'Beta' | 'Alpha' | 'Stable';
  language: string;
  license: string;
  branch: string;
  summary: string;
  tagline: string;
  stack: string[];
  quickInstall: CodeBlockData;
  specs: SpecRow[];
  sections: DocSection[];
}

export interface GuideDoc {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  sections: DocSection[];
}

export type RouteState =
  | { view: 'home' }
  | { view: 'project'; slug: string; anchor?: string }
  | { view: 'guide'; slug: string; anchor?: string };

export interface SearchResult {
  id: string;
  kind: 'project' | 'guide';
  title: string;
  subtitle: string;
  meta: string;
  route: RouteState;
  snippet: string;
  score: number;
}

export interface NavDocItem {
  id: string;
  title: string;
  group: string;
  route: RouteState;
}
