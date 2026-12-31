import { MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import { FIELD_NOTES } from '../../data/personal';

export function FieldNotesSection() {
  const { t } = useApp();

  return (
    <section id="notes" className="scroll-mt-24 py-12 sm:py-14">
      <h2 className="font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {t(UI_COPY.personal.notesHeading)}
      </h2>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {FIELD_NOTES.map((note) => (
          <article
            key={note.id}
            className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {note.date}
                </span>
                <span className="rounded-full bg-[var(--accent-gallery-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-gallery)]">
                  {t(note.tag)}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-lg font-medium leading-snug text-[var(--text-primary)]">
                {t(note.title)}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t(note.excerpt)}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gallery)]" aria-hidden="true" />
              <span>{t(note.location)}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
