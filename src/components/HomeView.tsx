import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import type { GuideDoc, ProjectCategory, ProjectDoc, RouteState } from '../types/docs';
import {
  buildHashRoute,
  filterProjects,
  getCategoryCounts,
} from '../utils/docsEngine';
import { BrandMark } from './BrandMark';

interface HomeViewProps {
  projects: ProjectDoc[];
  guides: GuideDoc[];
  theme: 'dark' | 'light';
  onNavigate: (route: RouteState) => void;
}

const FILTER_TABS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'mobile-web', label: 'Mobile & Web' },
  { id: 'systems', label: 'Systems & CLI' },
  { id: 'desktop-infra', label: 'Desktop & Infra' },
  { id: 'ai-security', label: 'AI & Security' },
];

export function HomeView({
  projects,
  guides,
  theme,
  onNavigate,
}: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [filterQuery, setFilterQuery] = useState('');

  const counts = useMemo(() => getCategoryCounts(projects), [projects]);

  const visibleProjects = useMemo(
    () => filterProjects(projects, selectedCategory, filterQuery),
    [projects, selectedCategory, filterQuery]
  );

  const handleRouteLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: RouteState
  ) => {
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <div>
      {/* Hero matching fourtexec.site visual architecture */}
      <section className="fourtexec-hero-grid border-b border-[var(--line)]">
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-16 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--mut)] tabular-nums">
                <span>{projects.length} documented projects</span>
                <span aria-hidden="true">·</span>
                <span>github.com/fourtexec</span>
              </div>

              <h1 className="font-display mt-5 max-w-[14ch] text-[36px] font-bold leading-[1.08] tracking-tight text-[var(--tx)] sm:text-[52px] lg:text-[62px]">
                Documentation for fourtexec
              </h1>

              <p className="mt-6 max-w-[58ch] text-[17px] leading-7 text-[var(--mut)]">
                Technical references, installation workflows, and architecture guides
                for our open-source software across Rust, Kotlin, Qt/Wayland, and
                zero-dependency web clients.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#projects-directory"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--acc)] bg-[var(--acc)] px-6 text-[15px] font-semibold text-[var(--acc-ink)] whitespace-nowrap transition-opacity hover:opacity-90"
                >
                  <span>Browse projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={buildHashRoute({ view: 'guide', slug: 'team-conventions' })}
                  onClick={(e) =>
                    handleRouteLink(e, { view: 'guide', slug: 'team-conventions' })
                  }
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--line2)] bg-transparent px-6 text-[15px] font-semibold text-[var(--tx)] whitespace-nowrap transition-colors hover:bg-[var(--panel2)]"
                >
                  Team & Architecture
                </a>
              </div>
            </div>

            <div className="flex items-center justify-start lg:col-span-5 lg:justify-end">
              <BrandMark variant="hero" theme={theme} />
            </div>
          </div>
        </div>
      </section>

      {/* Projects documentation directory */}
      <section
        id="projects-directory"
        className="mx-auto max-w-[1280px] scroll-mt-20 px-4 pt-16 sm:px-8 sm:pt-20"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-[26px] font-bold tracking-tight text-[var(--tx)] sm:text-[32px]">
              Projects
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[var(--mut)]">
              Every major repository from github.com/fourtexec with verified build
              steps, architecture summaries, and CLI references.
            </p>
          </div>

          <a
            href="https://github.com/fourtexec"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--mut)] whitespace-nowrap transition-colors hover:text-[var(--tx)]"
          >
            <span>All repositories on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Category segmented control + live filter input */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[var(--acc)] text-[var(--acc-ink)]'
                      : 'text-[var(--mut)] hover:bg-[var(--panel2)] hover:text-[var(--tx)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-code text-[11px] tabular-nums ${
                      active ? 'opacity-75' : 'text-[var(--dim)]'
                    }`}
                  >
                    {counts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[300px]">
            <label htmlFor="project-filter-input" className="sr-only">
              Filter projects by name, language, or stack
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dim)]"
              aria-hidden="true"
            />
            <input
              id="project-filter-input"
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Filter by repo, language, stack..."
              className="h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] pl-10 pr-9 text-sm text-[var(--tx)] placeholder:text-[var(--dim)] transition-colors focus:border-[var(--line2)] focus:outline-none"
            />
            {filterQuery && (
              <button
                type="button"
                onClick={() => setFilterQuery('')}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[var(--dim)] hover:text-[var(--tx)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Project cards grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-8 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-10 text-center">
            <p className="font-display text-lg font-semibold text-[var(--tx)]">
              No matching projects
            </p>
            <p className="mt-2 text-sm text-[var(--mut)]">
              Try clearing your filter query or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setFilterQuery('');
              }}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-full border border-[var(--line2)] px-5 text-sm font-medium text-[var(--tx)] transition-colors hover:bg-[var(--panel2)]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors duration-200 hover:border-[var(--line2)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-display font-medium tracking-wider text-[var(--dim)] tabular-nums">
                      {project.index}
                    </span>
                    <div className="flex items-center gap-2 text-[var(--mut)]">
                      <span>{project.language}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>
                  </div>

                  <h3 className="font-display mt-4 text-[22px] font-bold tracking-tight text-[var(--tx)]">
                    <a
                      href={buildHashRoute({
                        view: 'project',
                        slug: project.slug,
                      })}
                      onClick={(e) =>
                        handleRouteLink(e, { view: 'project', slug: project.slug })
                      }
                      className="no-underline transition-opacity hover:opacity-85"
                    >
                      {project.name}
                    </a>
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-6 text-[var(--mut)]">
                    {project.summary}
                  </p>

                  <p className="mt-4 font-code text-xs leading-6 text-[var(--dim)]">
                    {project.stack.slice(0, 5).join(' / ')}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                  <div className="flex items-center gap-5 text-sm font-medium">
                    <a
                      href={buildHashRoute({
                        view: 'project',
                        slug: project.slug,
                      })}
                      onClick={(e) =>
                        handleRouteLink(e, { view: 'project', slug: project.slug })
                      }
                      className="inline-flex items-center gap-1.5 text-[var(--tx)] whitespace-nowrap transition-opacity hover:opacity-80"
                    >
                      <span>Read docs</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--mut)] whitespace-nowrap transition-colors hover:text-[var(--tx)]"
                    >
                      <span>Source</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {project.websiteUrl && (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--mut)] whitespace-nowrap transition-colors hover:text-[var(--tx)]"
                      >
                        <span>Website</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <span className="font-code hidden text-xs text-[var(--dim)] sm:inline">
                    {project.license}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Ecosystem guides section */}
      <section className="mx-auto max-w-[1280px] px-4 pt-20 sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-[24px] font-bold tracking-tight text-[var(--tx)] sm:text-[28px]">
              Core guides
            </h2>
            <p className="mt-2 max-w-[62ch] text-[15px] text-[var(--mut)]">
              Cross-project engineering references covering team conventions, security
              boundaries, and troubleshooting across the entire fourtexec stack.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-6 transition-colors hover:border-[var(--line2)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-display text-[var(--dim)] tabular-nums">
                    {guide.index}
                  </span>
                  <span className="font-code text-[var(--dim)] tabular-nums">
                    {guide.sections.length} sections
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium text-[var(--mut)]">
                  {guide.subtitle}
                </p>
                <h3 className="font-display mt-2 text-[20px] font-bold leading-snug text-[var(--tx)]">
                  <a
                    href={buildHashRoute({ view: 'guide', slug: guide.slug })}
                    onClick={(e) =>
                      handleRouteLink(e, { view: 'guide', slug: guide.slug })
                    }
                    className="no-underline hover:opacity-85"
                  >
                    {guide.title}
                  </a>
                </h3>
                <p className="mt-2.5 text-[14px] leading-6 text-[var(--mut)]">
                  {guide.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--line)] pt-4">
                <a
                  href={buildHashRoute({ view: 'guide', slug: guide.slug })}
                  onClick={(e) =>
                    handleRouteLink(e, { view: 'guide', slug: guide.slug })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--tx)] whitespace-nowrap transition-opacity hover:opacity-80"
                >
                  <span>Read guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
