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
import { GUIDES } from '../data/guides';
import { PROJECTS } from '../data/projects';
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
        table: {
          headers: ['Flag', 'Meaning'],
          rows: [['--no-chsh', 'Install binary without modifying login shell']],
        },
        faqs: [
          {
            question: 'How do I disable session directory restore?',
            answer: 'Set NASH_RESTORE_DIR=0 inside ~/.nashrc.',
          },
        ],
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
        note: {
          title: 'Telemetry scrubbing',
          body: 'AnalyticsSanitizer strips student_id and JWTs before dispatch.',
        },
      },
    ],
  },
];

const sampleGuides: GuideDoc[] = [
  {
    slug: 'team-conventions',
    index: '01',
    title: 'Team & Architecture',
    subtitle: 'Engineering standards',
    summary: 'How fourtexec builds and ships open-source software.',
    sections: [
      {
        id: 'roster',
        title: 'Team roster',
        paragraphs: ['Independent team publishing software under github.com/fourtexec.'],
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
  assert.deepEqual(parseHashRoute('#/guide/team-conventions::roster'), {
    view: 'guide',
    slug: 'team-conventions',
    anchor: 'roster',
  });
});

test('buildHashRoute round-trips cleanly with parseHashRoute', () => {
  const routes = [
    { view: 'home' as const },
    { view: 'project' as const, slug: 'meshfoss', anchor: undefined },
    { view: 'project' as const, slug: 'meshfoss', anchor: 'liquid-glass' },
    { view: 'guide' as const, slug: 'team-conventions', anchor: 'roster' },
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

test('searchDocumentation ranks exact matches and indexes tables, notes, specs, and FAQs', () => {
  const exact = searchDocumentation(sampleProjects, sampleGuides, 'nash');
  assert.equal(exact.length, 1);
  assert.equal(exact[0].route.view, 'project');

  const tableMatch = searchDocumentation(sampleProjects, sampleGuides, '--no-chsh');
  assert.equal(tableMatch.length, 1);
  assert.equal(tableMatch[0].route.view, 'project');
  if (tableMatch[0].route.view === 'project') {
    assert.equal(tableMatch[0].route.slug, 'nash');
    assert.equal(tableMatch[0].route.anchor, 'build');
  }

  const faqMatch = searchDocumentation(sampleProjects, sampleGuides, 'NASH_RESTORE_DIR');
  assert.equal(faqMatch.length, 1);
  assert.equal(faqMatch[0].route.view, 'project');

  const noteMatch = searchDocumentation(sampleProjects, sampleGuides, 'AnalyticsSanitizer');
  assert.equal(noteMatch.length, 1);
  if (noteMatch[0].route.view === 'project') {
    assert.equal(noteMatch[0].route.slug, 'meshfoss');
    assert.equal(noteMatch[0].route.anchor, 'liquid-glass');
  }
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
  assert.equal(middle.next?.title, 'Team & Architecture');

  const last = getAdjacentDocItems(sampleProjects, sampleGuides, {
    view: 'guide',
    slug: 'team-conventions',
  });
  assert.equal(last.prev?.title, 'MESHFOSS');
  assert.equal(last.next, null);
});

test('live documentation corpus has complete depth, unique IDs, no removed items, and zero emojis', () => {
  assert.equal(PROJECTS.length, 10);
  assert.equal(GUIDES.length, 3);

  const projectSlugs = new Set<string>();
  for (const project of PROJECTS) {
    assert.ok(!projectSlugs.has(project.slug), `Duplicate project slug: ${project.slug}`);
    projectSlugs.add(project.slug);
    assert.ok(project.sections.length >= 3, `${project.name} should have full multi-section docs`);
    assert.ok(project.specs.length >= 5, `${project.name} should have detailed specs`);
    assert.notEqual(project.slug, 'fourtexec-web');

    const sectionIds = new Set<string>();
    for (const section of project.sections) {
      assert.ok(!sectionIds.has(section.id), `Duplicate section id ${section.id} in ${project.slug}`);
      sectionIds.add(section.id);
    }
  }

  const guideSlugs = new Set<string>();
  for (const guide of GUIDES) {
    assert.ok(!guideSlugs.has(guide.slug), `Duplicate guide slug: ${guide.slug}`);
    guideSlugs.add(guide.slug);
    assert.notEqual(guide.slug, 'github-pages');
    assert.ok(guide.sections.length >= 3, `${guide.title} should have >= 3 sections`);
  }

  // Verify deep search finds real technical flags and endpoints across the live corpus
  const shodanHit = searchDocumentation(PROJECTS, GUIDES, 'SHDN_COOKIE');
  assert.ok(shodanHit.some((r) => r.route.view === 'project' && r.route.slug === 'shodan-mcp'));

  const reavenHit = searchDocumentation(PROJECTS, GUIDES, '--acme-domain');
  assert.ok(reavenHit.some((r) => r.route.view === 'project' && r.route.slug === 'reaven'));

  const newtellerHit = searchDocumentation(PROJECTS, GUIDES, 'newteller-ctl');
  assert.ok(newtellerHit.some((r) => r.route.view === 'project' && r.route.slug === 'newteller'));

  const uxaoroHit = searchDocumentation(PROJECTS, GUIDES, 'PBKDF2-HMAC-SHA256');
  assert.ok(uxaoroHit.some((r) => r.route.view === 'project' && r.route.slug === 'uxaoro'));

  // Enforce zero emojis across the entire serialized documentation corpus
  const serialized = JSON.stringify({ PROJECTS, GUIDES });
  const emojiPattern = /\p{Extended_Pictographic}/u;
  assert.equal(emojiPattern.test(serialized), false, 'Documentation corpus must not contain emojis');
});
