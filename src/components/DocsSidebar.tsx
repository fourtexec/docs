import { X } from 'lucide-react';
import type { GuideDoc, ProjectDoc, RouteState } from '../types/docs';
import { buildHashRoute } from '../utils/docsEngine';

interface DocsSidebarProps {
  projects: ProjectDoc[];
  guides: GuideDoc[];
  route: RouteState;
  onNavigate: (route: RouteState) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const CATEGORY_ORDER: Array<{
  id: ProjectDoc['category'];
  label: string;
}> = [
  { id: 'mobile-web', label: 'Mobile & Web' },
  { id: 'systems', label: 'Systems & CLI' },
  { id: 'desktop-infra', label: 'Desktop & Infra' },
  { id: 'ai-security', label: 'AI & Security' },
];

export function DocsSidebar({
  projects,
  guides,
  route,
  onNavigate,
  mobileOpen = false,
  onCloseMobile,
}: DocsSidebarProps) {
  const handleSelect = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: RouteState
  ) => {
    event.preventDefault();
    onNavigate(target);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const navContent = (
    <nav aria-label="Documentation directory" className="space-y-7 pb-10">
      <div>
        <p className="px-3 text-xs font-semibold tracking-wide text-[var(--dim)]">
          Start
        </p>
        <ul className="mt-2 space-y-1">
          <li>
            <a
              href={buildHashRoute({ view: 'home' })}
              onClick={(e) => handleSelect(e, { view: 'home' })}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                route.view === 'home'
                  ? 'bg-[var(--panel2)] font-semibold text-[var(--tx)]'
                  : 'text-[var(--mut)] hover:bg-[var(--panel)] hover:text-[var(--tx)]'
              }`}
            >
              <span>Overview</span>
              <span className="font-code text-xs text-[var(--dim)] tabular-nums">
                {projects.length}
              </span>
            </a>
          </li>
        </ul>
      </div>

      {CATEGORY_ORDER.map((group) => {
        const items = projects.filter((p) => p.category === group.id);
        if (items.length === 0) return null;

        return (
          <div key={group.id}>
            <p className="px-3 text-xs font-semibold tracking-wide text-[var(--dim)]">
              {group.label}
            </p>
            <ul className="mt-2 space-y-1">
              {items.map((project) => {
                const active =
                  route.view === 'project' && route.slug === project.slug;
                return (
                  <li key={project.slug}>
                    <a
                      href={buildHashRoute({
                        view: 'project',
                        slug: project.slug,
                      })}
                      onClick={(e) =>
                        handleSelect(e, { view: 'project', slug: project.slug })
                      }
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                        active
                          ? 'border-[var(--line)] bg-[var(--panel2)] font-semibold text-[var(--tx)]'
                          : 'border-transparent text-[var(--mut)] hover:bg-[var(--panel)] hover:text-[var(--tx)]'
                      }`}
                    >
                      <span className="truncate">{project.name}</span>
                      <span className="font-code shrink-0 text-[11px] text-[var(--dim)] tabular-nums">
                        {project.index}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      <div>
        <p className="px-3 text-xs font-semibold tracking-wide text-[var(--dim)]">
          Guides
        </p>
        <ul className="mt-2 space-y-1">
          {guides.map((guide) => {
            const active = route.view === 'guide' && route.slug === guide.slug;
            return (
              <li key={guide.slug}>
                <a
                  href={buildHashRoute({ view: 'guide', slug: guide.slug })}
                  onClick={(e) =>
                    handleSelect(e, { view: 'guide', slug: guide.slug })
                  }
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'bg-[var(--panel2)] font-semibold text-[var(--tx)]'
                      : 'text-[var(--mut)] hover:bg-[var(--panel)] hover:text-[var(--tx)]'
                  }`}
                >
                  <span className="truncate">{guide.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop sticky sidebar */}
      <aside className="hidden w-[256px] shrink-0 lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-3">
          {navContent}
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Documentation menu"
        >
          <button
            type="button"
            aria-label="Close documentation menu"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative z-10 flex h-full w-[300px] max-w-[85vw] flex-col border-r border-[var(--line)] bg-[var(--bg)] p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-[var(--line)] pb-4">
              <span className="font-display text-sm font-semibold text-[var(--tx)]">
                fourtexec docs
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close documentation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-[var(--mut)] hover:text-[var(--tx)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{navContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
