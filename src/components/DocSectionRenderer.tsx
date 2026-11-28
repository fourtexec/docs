import { useState, type ReactNode } from 'react';
import { Check, ChevronDown, Link2 } from 'lucide-react';
import type { DocSection } from '../types/docs';
import { CodeBlock } from './CodeBlock';

function renderInlineCode(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-code rounded-[5px] bg-[var(--panel2)] px-1.5 py-0.5 text-[0.88em] text-[var(--tx)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

interface DocSectionRendererProps {
  section: DocSection;
  sectionUrl?: string;
}

export function DocSectionRenderer({ section, sectionUrl }: DocSectionRendererProps) {
  const [copiedAnchor, setCopiedAnchor] = useState(false);

  const handleCopyAnchor = async () => {
    if (!sectionUrl) return;
    const fullUrl = `${window.location.origin}${window.location.pathname}${sectionUrl}`;
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(fullUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = fullUrl;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopiedAnchor(true);
      window.setTimeout(() => setCopiedAnchor(false), 1800);
    }
  };

  return (
    <section
      id={section.id}
      className="scroll-mt-24 border-t border-[var(--line)] pt-8 first:border-t-0 first:pt-0"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-[21px] font-semibold tracking-tight text-[var(--tx)] sm:text-[24px]">
          {section.title}
        </h2>
        {sectionUrl && (
          <button
            type="button"
            onClick={handleCopyAnchor}
            aria-label={`Copy link to ${section.title}`}
            title={copiedAnchor ? 'Section link copied' : `Copy link to ${section.title}`}
            className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-[var(--dim)] transition-colors hover:border-[var(--line)] hover:bg-[var(--panel)] hover:text-[var(--tx)]"
          >
            {copiedAnchor ? (
              <Check className="h-3.5 w-3.5 text-[var(--tx)]" aria-hidden="true" />
            ) : (
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <div className="mt-4 space-y-4 text-[15.5px] leading-7 text-[var(--mut)]">
        {section.paragraphs.map((paragraph, idx) => (
          <p key={idx} className="max-w-[70ch]">
            {renderInlineCode(paragraph)}
          </p>
        ))}
      </div>

      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-5 space-y-2.5 pl-5 text-[15px] leading-7 text-[var(--mut)] list-disc marker:text-[var(--dim)]">
          {section.bullets.map((item, idx) => (
            <li key={idx} className="max-w-[68ch] pl-1">
              {renderInlineCode(item)}
            </li>
          ))}
        </ul>
      )}

      {section.codeBlocks && section.codeBlocks.length > 0 && (
        <div className="mt-5">
          {section.codeBlocks.map((block, idx) => (
            <CodeBlock key={idx} block={block} />
          ))}
        </div>
      )}

      {section.table && (
        <div className="mt-6 overflow-x-auto rounded-[14px] border border-[var(--line)] bg-[var(--panel)]">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--line)] bg-[var(--panel2)]">
                {section.table.headers.map((header, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-3 text-xs font-semibold tracking-tight text-[var(--tx)] whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {section.table.rows.map((row, rowIdx) => (
                <tr key={rowIdx} className="transition-colors hover:bg-[var(--panel2)]/60">
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`px-4 py-3 align-top leading-6 tabular-nums ${
                        cellIdx === 0
                          ? 'font-medium text-[var(--tx)]'
                          : 'text-[var(--mut)]'
                      }`}
                    >
                      {renderInlineCode(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.note && (
        <div
          className={`mt-6 rounded-[14px] border p-4 sm:p-5 ${
            section.note.tone === 'warning'
              ? 'border-[var(--line2)] bg-[var(--panel)] border-l-4 border-l-[var(--tx)]'
              : 'border-[var(--line)] bg-[var(--panel2)]'
          }`}
        >
          <p className="text-sm font-semibold text-[var(--tx)]">{section.note.title}</p>
          <p className="mt-1.5 text-sm leading-6 text-[var(--mut)]">
            {renderInlineCode(section.note.body)}
          </p>
        </div>
      )}

      {section.faqs && section.faqs.length > 0 && (
        <div className="mt-6 divide-y divide-[var(--line)] rounded-[14px] border border-[var(--line)] bg-[var(--panel)]">
          {section.faqs.map((item, idx) => (
            <details key={idx} className="group px-4 py-3.5 sm:px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14.5px] font-semibold text-[var(--tx)]">
                <span>{renderInlineCode(item.question)}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-[var(--dim)] transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 max-w-[68ch] text-sm leading-6 text-[var(--mut)]">
                {renderInlineCode(item.answer)}
              </p>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
