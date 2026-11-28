import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { GuideDoc, ProjectDoc, RouteState } from '../types/docs';
import { searchDocumentation } from '../utils/docsEngine';

interface SearchModalProps {
  open: boolean;
  projects: ProjectDoc[];
  guides: GuideDoc[];
  onClose: () => void;
  onNavigate: (route: RouteState) => void;
}

export function SearchModal({
  open,
  projects,
  guides,
  onClose,
  onNavigate,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => searchDocumentation(projects, guides, query),
    [projects, guides, query]
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) {
    return null;
  }

  const handleSelect = (route: RouteState) => {
    onNavigate(route);
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % results.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
      }
      return;
    }

    if (event.key === 'Enter' && results[selectedIndex]) {
      event.preventDefault();
      handleSelect(results[selectedIndex].route);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
    >
      <button
        type="button"
        aria-label="Close search modal"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-[620px] overflow-hidden rounded-[18px] border border-[var(--line2)] bg-[var(--panel)] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--dim)]" aria-hidden="true" />
          <label htmlFor="docs-search-input" className="sr-only">
            Search fourtexec documentation
          </label>
          <input
            ref={inputRef}
            id="docs-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search projects, commands, protocols, or architecture..."
            className="w-full bg-transparent text-[15px] text-[var(--tx)] placeholder:text-[var(--dim)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--mut)] hover:border-[var(--line2)] hover:text-[var(--tx)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
          {!query.trim() ? (
            <div className="p-3">
              <p className="px-2 text-xs font-semibold text-[var(--dim)]">
                Quick jumps
              </p>
              <div className="mt-2 space-y-1">
                {projects.slice(0, 6).map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() =>
                      handleSelect({ view: 'project', slug: project.slug })
                    }
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--panel2)]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[var(--tx)]">
                        {project.name}
                      </p>
                      <p className="text-xs text-[var(--mut)]">
                        {project.tagline}
                      </p>
                    </div>
                    <span className="font-code text-xs text-[var(--dim)]">
                      {project.language}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-[var(--tx)]">
                No results for "{query}"
              </p>
              <p className="mt-1 text-xs text-[var(--mut)]">
                Try searching for nash, MESHFOSS, NewTeller, Reaven, shodan, or IconKit.
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results" className="space-y-1">
              {results.map((result, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={result.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => handleSelect(result.route)}
                      className={`flex w-full items-start justify-between gap-4 rounded-xl px-3.5 py-3 text-left transition-colors ${
                        isSelected
                          ? 'bg-[var(--panel2)]'
                          : 'hover:bg-[var(--panel2)]/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-[var(--tx)]">
                            {result.title}
                          </span>
                          <span className="font-code text-xs text-[var(--dim)]">
                            {result.meta}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[var(--mut)]">
                          {result.snippet}
                        </p>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--dim)]"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-2.5 text-[11px] text-[var(--dim)]">
          <span>Use Up/Down to navigate, Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
