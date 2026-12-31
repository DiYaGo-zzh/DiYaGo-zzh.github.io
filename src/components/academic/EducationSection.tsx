import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EDUCATION } from '../../data/academic';
import { UI_COPY } from '../../data/i18n';

export function EducationSection() {
  const { t } = useApp();

  return (
    <section id="education" className="scroll-mt-28 md:scroll-mt-24">
      <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <h2 className="font-serif text-xl font-medium tracking-tight text-[var(--text-primary)]">
          {t(UI_COPY.academic.educationHeading)}
        </h2>
      </div>

      <ol className="relative space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[6px] before:w-px before:bg-[var(--border-subtle)]">
        {EDUCATION.map((item, index) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-6 h-3.5 w-3.5 rounded-full border-2 ${
                index === 0
                  ? 'border-[var(--accent-academic)] bg-[var(--accent-academic)] ring-4 ring-[var(--accent-academic-soft)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-primary)]'
              }`}
            />

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)]">
              <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                {t(item.period)}
              </p>

              <h3 className="mt-1.5 font-serif text-base sm:text-lg font-medium leading-snug text-[var(--text-primary)]">
                {t(item.degree)}
              </h3>

              <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                {t(item.institution)}
              </p>

              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
                {t(item.major)}
              </p>

              {item.advisor && (
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  <span>{t(UI_COPY.academic.advisorPrefix)} </span>
                  <a
                    href={item.advisor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-medium text-[var(--accent-academic)] underline decoration-[var(--accent-academic)]/40 underline-offset-4 transition-colors hover:text-[var(--accent-academic-hover)]"
                  >
                    <span>{t(item.advisor.name)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
              )}

              {item.note && (
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {t(item.note)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
