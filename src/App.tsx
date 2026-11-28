import { useCallback, useEffect, useState } from 'react';
import { ArticleView } from './components/ArticleView';
import { DocsSidebar } from './components/DocsSidebar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SearchModal } from './components/SearchModal';
import { GUIDES } from './data/guides';
import { PROJECTS } from './data/projects';
import type { RouteState } from './types/docs';
import { buildHashRoute, parseHashRoute } from './utils/docsEngine';

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem('fourtexec-theme');
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseHashRoute(window.location.hash)
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('fourtexec-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      if (!isTyping && event.key === '/') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((nextRoute: RouteState) => {
    const hash = buildHashRoute(nextRoute);
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRoute(nextRoute);
    setMobileNavOpen(false);
    if (nextRoute.view === 'home' || !nextRoute.anchor) {
      document.documentElement.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--tx)]">
      <Header
        route={route}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route.view === 'home' ? (
          <>
            {/* Mobile drawer remains accessible on Home view */}
            <div className="lg:hidden">
              <DocsSidebar
                projects={PROJECTS}
                guides={GUIDES}
                route={route}
                onNavigate={navigate}
                mobileOpen={mobileNavOpen}
                onCloseMobile={() => setMobileNavOpen(false)}
              />
            </div>
            <HomeView
              projects={PROJECTS}
              guides={GUIDES}
              theme={theme}
              onNavigate={navigate}
            />
          </>
        ) : (
          <ArticleView
            projects={PROJECTS}
            guides={GUIDES}
            route={route}
            onNavigate={navigate}
            mobileNavOpen={mobileNavOpen}
            onCloseMobileNav={() => setMobileNavOpen(false)}
          />
        )}
      </main>

      <Footer theme={theme} onNavigate={navigate} />

      <SearchModal
        open={searchOpen}
        projects={PROJECTS}
        guides={GUIDES}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}

export default App;
