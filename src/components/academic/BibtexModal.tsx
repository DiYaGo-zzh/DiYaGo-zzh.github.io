import { useEffect, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import type { PublicationItem } from '../../types/site';

interface BibtexModalProps {
  publication: PublicationItem | null;
  onClose: () => void;
}

export function BibtexModal({ publication, onClose }: BibtexModalProps) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCopied(false);
  }, [publication]);

  useEffect(() => {
    if (!publication) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [publication, onClose]);

  if (!publication) {
    return null;
  }

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(publication.bibtex);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = publication.bibtex;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bibtex-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[var(--accent-academic-soft)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--accent-academic)]">
                {publication.venueShort}
              </span>
              <h3
                id="bibtex-modal-title"
                className="font-serif text-lg font-medium text-[var(--text-primary)]"
              >
                {t(UI_COPY.academic.bibtex)}
              </h3>
            </div>
            <p className="mt-1.5 line-clamp-2 text-sm text-[var(--text-secondary)]">
              {publication.title}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.academic.close)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <pre className="mt-4 max-h-80 overflow-x-auto overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] select-all">
          <code>{publication.bibtex}</code>
        </pre>

        <div className="mt-4 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {t(UI_COPY.academic.close)}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-academic)] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-academic-hover)] dark:text-[var(--bg-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.academic.copied)}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.academic.copyBibtex)}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
