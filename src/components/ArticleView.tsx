import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { GuideDoc, ProjectDoc, RouteState } from '../types/docs';
import { buildHashRoute, getAdjacentDocItems } from '../utils/docsEngine';
import { CodeBlock } from './CodeBlock';
import { DocSectionRenderer } from './DocSectionRenderer';
import { DocsSidebar } from './DocsSidebar';

interface ArticleViewProps {
  projects: ProjectDoc[];
  guides: GuideDoc[];
  route: Extract<RouteState, { view: 'project' | 'guide' }>;
  onNavigate: (route: RouteState) => void;
  mobileNavOpen: boolean;
  onCloseMobileNav: () => void;
}

export function ArticleView({
  projects,
  guides,
  route,
  onNavigate,
  mobileNavOpen,
  onCloseMobileNav,
}: ArticleViewProps) {
  const project =
    route.view === 'project'
      ? projects.find((item) => item.slug === route.slug)
      : undefined;
  const guide =
    route.view === 'guide'
      ? guides.find((item) => item.slug === route.slug)
      : undefined;

  const sections = project ? project.sections : guide ? guide.sections : [];
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sections[0]?.id ?? ''
  );

  useEffect(() => {
    setActiveSectionId(route.anchor || sections[0]?.id || '');
  }, [route.view, route.slug, route.anchor, sections]);

  useEffect(() => {
    if (!route.anchor) {
      document.documentElement.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(route.anchor!);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);

    return () => window.clearTimeout(timer);
  }, [route.view, route.slug, route.anchor]);

  useEffect(() => {
    if (sections.length === 0) return;

    const handleScroll = () => {
      let current = sections[0].id;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = sec.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const { prev, next } = getAdjacentDocItems(projects, guides, route);

  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: RouteState
  ) => {
    event.preventDefault();
    onNavigate(target);
  };

  const jumpToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!project && !guide) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8">
        <div className="rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-10 text-center">
          <h1 className="font-display text-2xl font-bold text-[var(--tx)]">
            Document not found
          </h1>
          <p className="mt-3 text-sm text-[var(--mut)]">
            The requested documentation page does not exist in this index.
          </p>
          <a
            href={buildHashRoute({ view: 'home' })}
            onClick={(e) => handleLink(e, { view: 'home' })}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-[var(--acc)] bg-[var(--acc)] px-6 text-sm font-semibold text-[var(--acc-ink)]"
          >
            Back to overview
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-8">
      <div className="flex gap-10">
        <DocsSidebar
          projects={projects}
          guides={guides}
          route={route}
          onNavigate={onNavigate}
          mobileOpen={mobileNavOpen}
          onCloseMobile={onCloseMobileNav}
        />

        <article className="min-w-0 flex-1 max-w-[780px]">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[var(--dim)]"
          >
            <a
              href={buildHashRoute({ view: 'home' })}
              onClick={(e) => handleLink(e, { view: 'home' })}
              className="transition-colors hover:text-[var(--tx)]"
            >
              Docs
            </a>
            <span aria-hidden="true">/</span>
            <span>{project ? project.categoryLabel : 'Guides'}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--tx)]">
              {project ? project.name : guide!.title}
            </span>
          </nav>

          {/* Header block */}
          <header className="mt-5 border-b border-[var(--line)] pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--mut)]">
              <span className="font-display text-[var(--dim)] tabular-nums">
                {project ? project.index : guide!.index}
              </span>
              <span aria-hidden="true">·</span>
              {project ? (
                <>
                  <span className="font-code">{project.repoName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.language}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.license}</span>
                </>
              ) : (
                <span>{guide!.subtitle}</span>
              )}
            </div>

            <h1 className="font-display mt-4 text-[32px] font-bold tracking-tight text-[var(--tx)] sm:text-[42px]">
              {project ? project.name : guide!.title}
            </h1>

            <p className="mt-4 max-w-[66ch] text-[16.5px] leading-7 text-[var(--mut)]">
              {project ? project.summary : guide!.summary}
            </p>

            {project && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--acc)] bg-[var(--acc)] px-5 text-sm font-semibold text-[var(--acc-ink)] whitespace-nowrap transition-opacity hover:opacity-90"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--line2)] px-5 text-sm font-semibold text-[var(--tx)] whitespace-nowrap transition-colors hover:bg-[var(--panel2)]"
                  >
                    <span>Open website</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <span className="font-code text-xs text-[var(--dim)] tabular-nums sm:ml-1">
                  {sections.length} sections
                </span>
              </div>
            )}

            {!project && (
              <p className="mt-4 font-code text-xs text-[var(--dim)] tabular-nums">
                {sections.length} sections
              </p>
            )}
          </header>

          {/* Compact mobile/tablet On This Page navigation */}
          {sections.length > 0 && (
            <details className="mt-6 rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-4 xl:hidden">
              <summary className="cursor-pointer text-xs font-semibold tracking-wide text-[var(--tx)]">
                On this page ({sections.length} sections)
              </summary>
              <ul className="mt-3 grid gap-1.5 border-t border-[var(--line)] pt-3 text-sm sm:grid-cols-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => jumpToSection(section.id)}
                      className="text-left text-[var(--mut)] transition-colors hover:text-[var(--tx)]"
                    >
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          )}

          {/* Project quick install and specifications */}
          {project && (
            <div className="mt-8 space-y-8 border-b border-[var(--line)] pb-10">
              <div>
                <h2 className="font-display text-[19px] font-semibold text-[var(--tx)]">
                  Quick start
                </h2>
                <CodeBlock block={project.quickInstall} />
              </div>

              <div>
                <h2 className="font-display text-[19px] font-semibold text-[var(--tx)]">
                  Repository specifications
                </h2>
                <dl className="mt-4 divide-y divide-[var(--line)] rounded-[14px] border border-[var(--line)] bg-[var(--panel)]">
                  {project.specs.map((spec) => (
                    <div
                      key={spec.key}
                      className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-3 sm:gap-4"
                    >
                      <dt className="font-medium text-[var(--dim)]">{spec.key}</dt>
                      <dd className="font-code text-[13.5px] text-[var(--tx)] sm:col-span-2 tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {/* Main documentation sections */}
          <div className="mt-10 space-y-10">
            {sections.map((section) => {
              const sectionUrl =
                route.view === 'project'
                  ? buildHashRoute({
                      view: 'project',
                      slug: route.slug,
                      anchor: section.id,
                    })
                  : buildHashRoute({
                      view: 'guide',
                      slug: route.slug,
                      anchor: section.id,
                    });
              return (
                <DocSectionRenderer
                  key={section.id}
                  section={section}
                  sectionUrl={sectionUrl}
                />
              );
            })}
          </div>

          {/* Previous / Next document navigation */}
          <nav
            aria-label="Adjacent documentation pages"
            className="mt-14 grid gap-4 border-t border-[var(--line)] pt-8 sm:grid-cols-2"
          >
            {prev ? (
              <a
                href={buildHashRoute(prev.route)}
                onClick={(e) => handleLink(e, prev.route)}
                className="flex flex-col rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-5 transition-colors hover:border-[var(--line2)]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--dim)]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </span>
                <span className="font-display mt-2 text-base font-semibold text-[var(--tx)]">
                  {prev.title}
                </span>
              </a>
            ) : (
              <div />
            )}

            {next ? (
              <a
                href={buildHashRoute(next.route)}
                onClick={(e) => handleLink(e, next.route)}
                className="flex flex-col items-end rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-5 text-right transition-colors hover:border-[var(--line2)]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--dim)]">
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-display mt-2 text-base font-semibold text-[var(--tx)]">
                  {next.title}
                </span>
              </a>
            ) : (
              <div />
            )}
          </nav>
        </article>

        {/* Right sticky Table of Contents */}
        <aside className="hidden w-[220px] shrink-0 xl:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <p className="text-xs font-semibold tracking-wide text-[var(--dim)]">
              On this page
            </p>
            <ul className="mt-3 space-y-2 border-l border-[var(--line)] pl-4 text-[13px]">
              {sections.map((section) => {
                const isActive = activeSectionId === section.id;
                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => jumpToSection(section.id)}
                      className={`text-left leading-5 transition-colors ${
                        isActive
                          ? 'font-semibold text-[var(--tx)]'
                          : 'text-[var(--mut)] hover:text-[var(--tx)]'
                      }`}
                    >
                      {section.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
