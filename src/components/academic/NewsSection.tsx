import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RECENT_NEWS } from '../../data/academic';
import { UI_COPY } from '../../data/i18n';

export function NewsSection() {
  const { t } = useApp();

  return (
    <section id="news" className="scroll-mt-28 md:scroll-mt-24">
      <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <h2 className="font-serif text-xl font-medium tracking-tight text-[var(--text-primary)]">
          {t(UI_COPY.academic.newsHeading)}
        </h2>
      </div>

      <ul className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)]">
        {RECENT_NEWS.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-5"
          >
            <div className="flex shrink-0 items-center gap-2 sm:w-32">
              <time
                dateTime={item.date}
                className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]"
              >
                {t(item.dateLabel)}
              </time>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {item.tag && (
                  <span className="inline-flex items-center rounded-md bg-[var(--accent-academic-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-academic)]">
                    {t(item.tag)}
                  </span>
                )}
                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  {t(item.content)}
                </p>
              </div>

              {item.link && (
                <a
                  href={item.link.href}
                  target={item.link.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-academic)] underline decoration-[var(--accent-academic)]/40 underline-offset-4 transition-colors hover:text-[var(--accent-academic-hover)]"
                >
                  <span>{t(item.link.label)}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
