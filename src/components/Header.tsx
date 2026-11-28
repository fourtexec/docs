import { Menu, Moon, Search, Sun } from 'lucide-react';
import type { RouteState } from '../types/docs';
import { buildHashRoute } from '../utils/docsEngine';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  route: RouteState;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMobileNav: () => void;
  onNavigate: (route: RouteState) => void;
}

export function Header({
  route,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenMobileNav,
  onNavigate,
}: HeaderProps) {
  const isOverview = route.view === 'home';
  const isProject = route.view === 'project';
  const isTeamGuide = route.view === 'guide' && route.slug === 'team-conventions';

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: RouteState
  ) => {
    event.preventDefault();
    onNavigate(target);
  };

  return (
    <header
      className="sticky top-0 z-30 border-b border-[var(--line)] backdrop-blur-md"
      style={{ backgroundColor: 'var(--head)' }}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open documentation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-[var(--mut)] transition-colors hover:border-[var(--line2)] hover:text-[var(--tx)] lg:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={buildHashRoute({ view: 'home' })}
            onClick={(e) => handleNavClick(e, { view: 'home' })}
            className="inline-flex items-center gap-2 text-[var(--tx)] no-underline whitespace-nowrap shrink-0"
          >
            <BrandMark variant="compact" theme={theme} />
            <span className="font-display text-[15px] font-semibold tracking-tight">
              fourtexec
            </span>
          </a>
        </div>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="Primary documentation navigation"
          className="hidden items-center gap-6 md:flex"
        >
          <a
            href={buildHashRoute({ view: 'home' })}
            onClick={(e) => handleNavClick(e, { view: 'home' })}
            className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isOverview
                ? 'text-[var(--tx)] underline underline-offset-8 decoration-[var(--tx)]'
                : 'text-[var(--mut)] hover:text-[var(--tx)]'
            }`}
          >
            Overview
          </a>
          <a
            href={buildHashRoute({ view: 'project', slug: 'meshfoss' })}
            onClick={(e) =>
              handleNavClick(e, { view: 'project', slug: 'meshfoss' })
            }
            className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isProject
                ? 'text-[var(--tx)] underline underline-offset-8 decoration-[var(--tx)]'
                : 'text-[var(--mut)] hover:text-[var(--tx)]'
            }`}
          >
            Projects
          </a>
          <a
            href={buildHashRoute({ view: 'guide', slug: 'team-conventions' })}
            onClick={(e) =>
              handleNavClick(e, { view: 'guide', slug: 'team-conventions' })
            }
            className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              isTeamGuide
                ? 'text-[var(--tx)] underline underline-offset-8 decoration-[var(--tx)]'
                : 'text-[var(--mut)] hover:text-[var(--tx)]'
            }`}
          >
            Team
          </a>
          <a
            href="https://github.com/fourtexec"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[var(--mut)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--tx)]"
          >
            GitHub
          </a>
        </nav>

        {/* Zone 3: Primary search action + fourtexec theme switch */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search documentation"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-3.5 text-xs font-medium text-[var(--mut)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--line2)] hover:text-[var(--tx)]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search docs</span>
            <kbd className="font-code hidden rounded border border-[var(--line)] bg-[var(--panel2)] px-1.5 py-0.5 text-[11px] text-[var(--dim)] sm:inline">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-[var(--mut)] shrink-0 transition-colors hover:border-[var(--line2)] hover:text-[var(--tx)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
