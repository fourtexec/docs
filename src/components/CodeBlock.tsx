import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { CodeBlockData } from '../types/docs';

interface CodeBlockProps {
  block: CodeBlockData;
}

export function CodeBlock({ block }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let didCopy = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(block.code);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = block.code;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--code-bg)]">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 text-xs text-[var(--mut)]">
          <span className="truncate font-medium text-[var(--tx)]">{block.label}</span>
          <span aria-hidden="true">/</span>
          <span className="font-code text-[var(--dim)]">{block.language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${block.label}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--panel)] px-2.5 py-1 text-xs font-medium text-[var(--mut)] whitespace-nowrap transition-colors duration-150 hover:border-[var(--line2)] hover:text-[var(--tx)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13.5px] leading-relaxed text-[var(--tx)]">
        <code className="font-code">{block.code}</code>
      </pre>
    </div>
  );
}
