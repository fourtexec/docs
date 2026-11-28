import type {
  GuideDoc,
  NavDocItem,
  ProjectCategory,
  ProjectDoc,
  RouteState,
  SearchResult,
} from '../types/docs';

export function parseHashRoute(rawHash: string): RouteState {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { view: 'home' };
  }

  const [pathPart, anchorPart] = cleaned.split('::');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments[0] === 'project' && segments[1]) {
    return {
      view: 'project',
      slug: decodeURIComponent(segments[1]),
      anchor: anchorPart ? decodeURIComponent(anchorPart) : undefined,
    };
  }

  if (segments[0] === 'guide' && segments[1]) {
    return {
      view: 'guide',
      slug: decodeURIComponent(segments[1]),
      anchor: anchorPart ? decodeURIComponent(anchorPart) : undefined,
    };
  }

  return { view: 'home' };
}

export function buildHashRoute(route: RouteState): string {
  if (route.view === 'home') {
    return '#/';
  }

  const base =
    route.view === 'project'
      ? `#/project/${encodeURIComponent(route.slug)}`
      : `#/guide/${encodeURIComponent(route.slug)}`;

  return route.anchor ? `${base}::${encodeURIComponent(route.anchor)}` : base;
}

export function filterProjects(
  projects: ProjectDoc[],
  category: ProjectCategory,
  query: string
): ProjectDoc[] {
  const normalized = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalized) {
      return true;
    }

    const haystack = [
      project.name,
      project.repoName,
      project.language,
      project.summary,
      project.tagline,
      project.categoryLabel,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function getCategoryCounts(
  projects: ProjectDoc[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    systems: 0,
    'mobile-web': 0,
    'ai-security': 0,
    'desktop-infra': 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function searchDocumentation(
  projects: ProjectDoc[],
  guides: GuideDoc[],
  rawQuery: string
): SearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [];
  }

  const results: SearchResult[] = [];

  for (const project of projects) {
    let score = 0;
    let snippet = project.summary;
    let anchor: string | undefined;

    const nameLower = project.name.toLowerCase();
    const repoLower = project.repoName.toLowerCase();
    const slugLower = project.slug.toLowerCase();

    if (nameLower === query || slugLower === query || repoLower === query) {
      score += 120;
    } else if (nameLower.startsWith(query) || repoLower.startsWith(query)) {
      score += 85;
    } else if (nameLower.includes(query) || repoLower.includes(query)) {
      score += 65;
    }

    if (project.language.toLowerCase().includes(query)) {
      score += 35;
    }

    if (project.stack.some((item) => item.toLowerCase().includes(query))) {
      score += 30;
    }

    if (project.summary.toLowerCase().includes(query)) {
      score += 25;
      snippet = project.summary;
    }

    if (project.quickInstall.code.toLowerCase().includes(query)) {
      score += 20;
      snippet = project.quickInstall.code.split('\n')[0];
    }

    const specMatch = project.specs.find(
      (spec) =>
        spec.key.toLowerCase().includes(query) ||
        spec.value.toLowerCase().includes(query)
    );
    if (specMatch) {
      score += 18;
      if (snippet === project.summary) {
        snippet = `${specMatch.key}: ${specMatch.value}`;
      }
    }

    for (const section of project.sections) {
      const titleMatch = section.title.toLowerCase().includes(query);
      const paraMatch = section.paragraphs.find((p) =>
        p.toLowerCase().includes(query)
      );
      const bulletMatch = section.bullets?.find((b) =>
        b.toLowerCase().includes(query)
      );
      const codeMatch = section.codeBlocks?.find(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.label.toLowerCase().includes(query)
      );
      const tableRowMatch = section.table?.rows.find((row) =>
        row.some((cell) => cell.toLowerCase().includes(query))
      );
      const noteMatch =
        section.note &&
        (section.note.title.toLowerCase().includes(query) ||
          section.note.body.toLowerCase().includes(query))
          ? section.note
          : undefined;
      const faqMatch = section.faqs?.find(
        (f) =>
          f.question.toLowerCase().includes(query) ||
          f.answer.toLowerCase().includes(query)
      );

      if (
        titleMatch ||
        paraMatch ||
        bulletMatch ||
        codeMatch ||
        tableRowMatch ||
        noteMatch ||
        faqMatch
      ) {
        score += titleMatch ? 30 : 15;
        if (!anchor) {
          anchor = section.id;
        }
        if (paraMatch) {
          snippet = paraMatch;
        } else if (bulletMatch) {
          snippet = bulletMatch;
        } else if (tableRowMatch) {
          snippet = tableRowMatch.join(' — ');
        } else if (faqMatch) {
          snippet = `${faqMatch.question}: ${faqMatch.answer}`;
        } else if (noteMatch) {
          snippet = `${noteMatch.title}: ${noteMatch.body}`;
        } else if (codeMatch) {
          snippet = codeMatch.code
            .split('\n')
            .find((line) => line.toLowerCase().includes(query)) || codeMatch.code.split('\n')[0];
        }
      }
    }

    if (score > 0) {
      results.push({
        id: `project:${project.slug}`,
        kind: 'project',
        title: project.name,
        subtitle: project.repoName,
        meta: `${project.language} / ${project.status}`,
        route: { view: 'project', slug: project.slug, anchor },
        snippet,
        score,
      });
    }
  }

  for (const guide of guides) {
    let score = 0;
    let snippet = guide.summary;
    let anchor: string | undefined;

    if (guide.title.toLowerCase().includes(query)) {
      score += 75;
    }
    if (guide.summary.toLowerCase().includes(query)) {
      score += 30;
    }

    for (const section of guide.sections) {
      const titleMatch = section.title.toLowerCase().includes(query);
      const paraMatch = section.paragraphs.find((p) =>
        p.toLowerCase().includes(query)
      );
      const bulletMatch = section.bullets?.find((b) =>
        b.toLowerCase().includes(query)
      );
      const codeMatch = section.codeBlocks?.find(
        (c) =>
          c.code.toLowerCase().includes(query) ||
          c.label.toLowerCase().includes(query)
      );
      const tableRowMatch = section.table?.rows.find((row) =>
        row.some((cell) => cell.toLowerCase().includes(query))
      );
      const noteMatch =
        section.note &&
        (section.note.title.toLowerCase().includes(query) ||
          section.note.body.toLowerCase().includes(query))
          ? section.note
          : undefined;
      const faqMatch = section.faqs?.find(
        (f) =>
          f.question.toLowerCase().includes(query) ||
          f.answer.toLowerCase().includes(query)
      );

      if (
        titleMatch ||
        paraMatch ||
        bulletMatch ||
        codeMatch ||
        tableRowMatch ||
        noteMatch ||
        faqMatch
      ) {
        score += titleMatch ? 28 : 14;
        if (!anchor) {
          anchor = section.id;
        }
        if (paraMatch) {
          snippet = paraMatch;
        } else if (bulletMatch) {
          snippet = bulletMatch;
        } else if (tableRowMatch) {
          snippet = tableRowMatch.join(' — ');
        } else if (faqMatch) {
          snippet = `${faqMatch.question}: ${faqMatch.answer}`;
        } else if (noteMatch) {
          snippet = `${noteMatch.title}: ${noteMatch.body}`;
        } else if (codeMatch) {
          snippet = codeMatch.code
            .split('\n')
            .find((line) => line.toLowerCase().includes(query)) || codeMatch.code.split('\n')[0];
        }
      }
    }

    if (score > 0) {
      results.push({
        id: `guide:${guide.slug}`,
        kind: 'guide',
        title: guide.title,
        subtitle: 'Guide',
        meta: 'Documentation Guide',
        route: { view: 'guide', slug: guide.slug, anchor },
        snippet,
        score,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}

export function getOrderedDocItems(
  projects: ProjectDoc[],
  guides: GuideDoc[]
): NavDocItem[] {
  const projectItems: NavDocItem[] = projects.map((project) => ({
    id: `project:${project.slug}`,
    title: project.name,
    group: project.categoryLabel,
    route: { view: 'project', slug: project.slug },
  }));

  const guideItems: NavDocItem[] = guides.map((guide) => ({
    id: `guide:${guide.slug}`,
    title: guide.title,
    group: 'Guides',
    route: { view: 'guide', slug: guide.slug },
  }));

  return [...projectItems, ...guideItems];
}

export function getAdjacentDocItems(
  projects: ProjectDoc[],
  guides: GuideDoc[],
  currentRoute: RouteState
): { prev: NavDocItem | null; next: NavDocItem | null } {
  if (currentRoute.view === 'home') {
    return { prev: null, next: null };
  }

  const ordered = getOrderedDocItems(projects, guides);
  const currentId = `${currentRoute.view}:${currentRoute.slug}`;
  const idx = ordered.findIndex((item) => item.id === currentId);

  if (idx === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}
