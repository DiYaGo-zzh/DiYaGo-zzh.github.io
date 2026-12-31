import { useState } from 'react';
import { Code2, ExternalLink, FileText, Globe, Quote } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PUBLICATIONS } from '../../data/academic';
import { UI_COPY } from '../../data/i18n';
import type { PublicationItem } from '../../types/site';
import { BibtexModal } from './BibtexModal';

export function PublicationsSection() {
  const { t } = useApp();
  const [activeBibtex, setActiveBibtex] = useState<PublicationItem | null>(null);

  return (
    <section id="publications" className="scroll-mt-28 md:scroll-mt-24">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <h2 className="font-serif text-xl font-medium tracking-tight text-[var(--text-primary)]">
          {t(UI_COPY.academic.publicationsHeading)}
        </h2>
        <p className="font-mono text-xs text-[var(--text-muted)]">
          {t(UI_COPY.academic.correspondingAuthor)}
        </p>
      </div>

      <div className="space-y-5">
        {PUBLICATIONS.map((pub) => (
          <article
            key={pub.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-[var(--accent-academic-soft)] px-2.5 py-0.5 font-mono font-medium text-[var(--accent-academic)]">
                {pub.venueShort}
              </span>
              <span className="text-[var(--text-muted)]">
                {pub.venue}
                {pub.pages ? `, pp. ${pub.pages}` : ''}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-lg sm:text-xl font-medium leading-snug text-[var(--text-primary)]">
              {pub.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed">
              {pub.authors.map((author, index) => (
                <span key={`${pub.id}-${author.name}`}>
                  {author.isMe ? (
                    <strong className="font-semibold text-[var(--text-primary)] underline decoration-[var(--accent-academic)]/60 decoration-2 underline-offset-4">
                      {author.name}
                    </strong>
                  ) : (
                    <span className="text-[var(--text-secondary)]">{author.name}</span>
                  )}
                  {author.isCorresponding && (
                    <sup
                      className="ml-0.5 font-mono text-[11px] font-medium text-[var(--accent-academic)]"
                      title={t(UI_COPY.academic.correspondingAuthor)}
                    >
                      *
                    </sup>
                  )}
                  {index < pub.authors.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t(pub.summary)}
            </p>

            {pub.doi && (
              <p className="mt-2.5 font-mono text-xs text-[var(--text-muted)]">
                DOI: {pub.doi}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {pub.pdfUrl && (
                <a
                  href={pub.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.academic.paperPdf)}</span>
                </a>
              )}

              {pub.doiUrl && (
                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.academic.paperDoi)}</span>
                </a>
              )}

              {pub.codeUrl && (
                <a
                  href={pub.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.academic.paperCode)}</span>
                </a>
              )}

              {pub.projectUrl && (
                <a
                  href={pub.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.academic.paperProject)}</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => setActiveBibtex(pub)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
              >
                <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.academic.bibtex)}</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <BibtexModal publication={activeBibtex} onClose={() => setActiveBibtex(null)} />
    </section>
  );
}
