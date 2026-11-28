import type { RouteState } from '../types/docs';
import { buildHashRoute } from '../utils/docsEngine';

import { BrandMark } from './BrandMark';

interface FooterProps {
  theme: 'dark' | 'light';
  onNavigate: (route: RouteState) => void;
}

export function Footer({ theme, onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, route: RouteState) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="mt-24 border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandMark variant="footer" theme={theme} />
            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--mut)]">
              We make open-source software. Technical documentation for our public
              repositories on GitHub.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--dim)]">
              Documentation
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--mut)]">
              <li>
                <a
                  href={buildHashRoute({ view: 'home' })}
                  onClick={(e) => go(e, { view: 'home' })}
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  Overview
                </a>
              </li>
              <li>
                <a
                  href={buildHashRoute({ view: 'project', slug: 'meshfoss' })}
                  onClick={(e) => go(e, { view: 'project', slug: 'meshfoss' })}
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href={buildHashRoute({ view: 'guide', slug: 'team-conventions' })}
                  onClick={(e) =>
                    go(e, { view: 'guide', slug: 'team-conventions' })
                  }
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  Team & Architecture
                </a>
              </li>
              <li>
                <a
                  href={buildHashRoute({ view: 'guide', slug: 'security-privacy' })}
                  onClick={(e) =>
                    go(e, { view: 'guide', slug: 'security-privacy' })
                  }
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  Security & Trust Model
                </a>
              </li>
              <li>
                <a
                  href={buildHashRoute({ view: 'guide', slug: 'troubleshooting-faq' })}
                  onClick={(e) =>
                    go(e, { view: 'guide', slug: 'troubleshooting-faq' })
                  }
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  Troubleshooting & FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--dim)]">
              Find us
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--mut)]">
              <li>
                <a
                  href="https://fourtexec.site"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  fourtexec.site
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/fourtexec"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="mailto:join@fourtexec.site"
                  className="transition-colors hover:text-[var(--tx)]"
                >
                  join@fourtexec.site
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-xs text-[var(--dim)]">
          <span>© 2026 fourtexec</span>
          <span>Open-source documentation</span>
        </div>
      </div>
    </footer>
  );
}
