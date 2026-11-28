import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHashRoute,
  filterProjects,
  getAdjacentDocItems,
  getCategoryCounts,
  parseHashRoute,
  searchDocumentation,
} from './docsEngine';
import type { GuideDoc, ProjectDoc } from '../types/docs';

const sampleProjects: ProjectDoc[] = [
  {
    slug: 'nash',
    index: '01',
    name: 'nash',
    repoName: 'fourtexec/nash',
    repoUrl: 'https://github.com/fourtexec/nash',
    category: 'systems',
    categoryLabel: 'Systems & CLI',
    status: 'Active',
    language: 'Rust',
    license: 'MIT',
    branch: 'main',
    summary: 'An sh-compatible shell written in Rust with libc as its only dependency.',
    tagline: 'POSIX shell with zsh ergonomics',
    stack: ['Rust', 'POSIX sh', 'Linux', 'macOS', 'Android'],
    quickInstall: {
      label: 'Install stable',
      language: 'sh',
      code: 'wget -qO- https://raw.githubusercontent.com/fourtexec/nash/main/install.sh | sh',
    },
    specs: [{ key: 'Runtime dependency', value: 'libc only' }],
    sections: [
      {
        id: 'build',
        title: 'Building from source',
        paragraphs: ['Compile with cargo build --release for optimal startup latency.'],
      },
    ],
  },
  {
    slug: 'meshfoss',
    index: '02',
    name: 'MESHFOSS',
    repoName: 'fourtexec/MESHFOSS',
    repoUrl: 'https://github.com/fourtexec/MESHFOSS',
    category: 'mobile-web',
    categoryLabel: 'Mobile & Web',
    status: 'Active',
    language: 'Kotlin',
    license: 'GPL-3.0',
    branch: 'main',
    summary: 'Native Android client for school.mos.ru with Jetpack Compose.',
    tagline: 'Open-source Android client for MESH',
    stack: ['Kotlin', 'Jetpack Compose', 'Android', 'Material 3'],
    quickInstall: {
      label: 'Clone repository',
      language: 'sh',
      code: 'git clone https://github.com/fourtexec/MESHFOSS.git',
    },
    specs: [{ key: 'UI stack', value: 'Jetpack Compose' }],
    sections: [
      {
        id: 'liquid-glass',
        title: 'Liquid Glass engine',
        paragraphs: ['Optional refraction layer powered by AndroidLiquidGlass.'],
      },
    ],
  },
];

const sampleGuides: GuideDoc[] = [
  {
    slug: 'github-pages',
    index: '01',
    title: 'Push to GitHub Pages',
    subtitle: 'Static deployment',
    summary: 'Publish the documentation site directly via GitHub Actions or gh-pages.',
    sections: [
      {
        id: 'workflow',
        title: 'Automated Actions workflow',
        paragraphs: ['Push to main to publish dist/ via deploy-pages.'],
      },
    ],
  },
];

test('parseHashRoute handles home, project, guide, and section anchors', () => {
  assert.deepEqual(parseHashRoute(''), { view: 'home' });
  assert.deepEqual(parseHashRoute('#/'), { view: 'home' });
  assert.deepEqual(parseHashRoute('#/project/nash'), {
    view: 'project',
    slug: 'nash',
    anchor: undefined,
  });
  assert.deepEqual(parseHashRoute('#/project/nash::build'), {
    view: 'project',
    slug: 'nash',
    anchor: 'build',
  });
  assert.deepEqual(parseHashRoute('#/guide/github-pages::workflow'), {
    view: 'guide',
    slug: 'github-pages',
    anchor: 'workflow',
  });
});

test('buildHashRoute round-trips cleanly with parseHashRoute', () => {
  const routes = [
    { view: 'home' as const },
    { view: 'project' as const, slug: 'meshfoss', anchor: undefined },
    { view: 'project' as const, slug: 'meshfoss', anchor: 'liquid-glass' },
    { view: 'guide' as const, slug: 'github-pages', anchor: 'workflow' },
  ];

  for (const route of routes) {
    assert.deepEqual(parseHashRoute(buildHashRoute(route)), route);
  }
});

test('filterProjects filters by category and search keyword', () => {
  assert.equal(filterProjects(sampleProjects, 'all', '').length, 2);
  assert.equal(filterProjects(sampleProjects, 'systems', '').length, 1);
  assert.equal(filterProjects(sampleProjects, 'systems', '')[0].slug, 'nash');
  assert.equal(filterProjects(sampleProjects, 'all', 'compose').length, 1);
  assert.equal(filterProjects(sampleProjects, 'all', 'compose')[0].slug, 'meshfoss');
  assert.equal(filterProjects(sampleProjects, 'desktop-infra', '').length, 0);
});

test('getCategoryCounts computes accurate totals', () => {
  const counts = getCategoryCounts(sampleProjects);
  assert.equal(counts.all, 2);
  assert.equal(counts.systems, 1);
  assert.equal(counts['mobile-web'], 1);
  assert.equal(counts['ai-security'], 0);
  assert.equal(counts['desktop-infra'], 0);
});

test('searchDocumentation ranks exact matches first and indexes section content', () => {
  const exact = searchDocumentation(sampleProjects, sampleGuides, 'nash');
  assert.equal(exact.length, 1);
  assert.equal(exact[0].route.view, 'project');
  if (exact[0].route.view === 'project') {
    assert.equal(exact[0].route.slug, 'nash');
  }

  const sectionMatch = searchDocumentation(sampleProjects, sampleGuides, 'refraction');
  assert.equal(sectionMatch.length, 1);
  if (sectionMatch[0].route.view === 'project') {
    assert.equal(sectionMatch[0].route.slug, 'meshfoss');
    assert.equal(sectionMatch[0].route.anchor, 'liquid-glass');
  }

  const guideMatch = searchDocumentation(sampleProjects, sampleGuides, 'github pages');
  assert.equal(guideMatch.length, 1);
  assert.equal(guideMatch[0].kind, 'guide');
});

test('getAdjacentDocItems returns valid previous and next links across projects and guides', () => {
  const first = getAdjacentDocItems(sampleProjects, sampleGuides, {
    view: 'project',
    slug: 'nash',
  });
  assert.equal(first.prev, null);
  assert.equal(first.next?.title, 'MESHFOSS');

  const middle = getAdjacentDocItems(sampleProjects, sampleGuides, {
    view: 'project',
    slug: 'meshfoss',
  });
  assert.equal(middle.prev?.title, 'nash');
  assert.equal(middle.next?.title, 'Push to GitHub Pages');

  const last = getAdjacentDocItems(sampleProjects, sampleGuides, {
    view: 'guide',
    slug: 'github-pages',
  });
  assert.equal(last.prev?.title, 'MESHFOSS');
  assert.equal(last.next, null);
});
