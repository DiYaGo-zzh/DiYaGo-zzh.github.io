import { Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HONORS } from '../../data/academic';
import { UI_COPY } from '../../data/i18n';

export function HonorsSection() {
  const { t } = useApp();

  return (
    <section id="honors" className="scroll-mt-28 md:scroll-mt-24">
      <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <h2 className="font-serif text-xl font-medium tracking-tight text-[var(--text-primary)]">
          {t(UI_COPY.academic.honorsHeading)}
        </h2>
      </div>

      <div className="space-y-4">
        {HONORS.map((honor) => (
          <article
            key={honor.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-academic-soft)] text-[var(--accent-academic)]">
                  <Award className="h-4.5 w-4.5" aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[var(--accent-academic-soft)] px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-[var(--accent-academic)]">
                      {honor.year}
                    </span>
                    {honor.level && (
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]">
                        {t(honor.level)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-serif text-base sm:text-lg font-medium leading-snug text-[var(--text-primary)]">
                    {t(honor.title)}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {t(honor.issuer)}
                  </p>

                  {honor.description && (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {t(honor.description)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
