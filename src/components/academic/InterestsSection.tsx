import { useApp } from '../../context/AppContext';
import { RESEARCH_INTERESTS } from '../../data/academic';
import { UI_COPY } from '../../data/i18n';

export function InterestsSection() {
  const { t } = useApp();

  return (
    <section id="interests" className="scroll-mt-28 md:scroll-mt-24">
      <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <h2 className="font-serif text-xl font-medium tracking-tight text-[var(--text-primary)]">
          {t(UI_COPY.academic.interestsHeading)}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {RESEARCH_INTERESTS.map((interest) => (
          <article
            key={interest.id}
            className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
          >
            <div>
              <h3 className="font-serif text-base font-medium leading-snug text-[var(--text-primary)]">
                {t(interest.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t(interest.description)}
              </p>
            </div>

            {interest.keywords.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {interest.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
