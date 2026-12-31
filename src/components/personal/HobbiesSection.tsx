import {
  BookOpen,
  Camera,
  Code2,
  Coffee,
  Compass,
  Film,
  type LucideIcon,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import { HOBBIES } from '../../data/personal';
import type { HobbyItem } from '../../types/site';

const HOBBY_ICONS: Record<HobbyItem['icon'], LucideIcon> = {
  camera: Camera,
  compass: Compass,
  film: Film,
  code: Code2,
  book: BookOpen,
  coffee: Coffee,
};

export function HobbiesSection() {
  const { t } = useApp();

  return (
    <section
      id="hobbies"
      className="scroll-mt-24 border-b border-[var(--border-subtle)] py-12 sm:py-14"
    >
      <h2 className="font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {t(UI_COPY.personal.hobbiesHeading)}
      </h2>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
        {HOBBIES.map((hobby) => {
          const IconComponent = HOBBY_ICONS[hobby.icon] ?? Camera;

          return (
            <article
              key={hobby.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-gallery-soft)] text-[var(--accent-gallery)]">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium leading-snug text-[var(--text-primary)]">
                      {t(hobby.title)}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs tracking-wide text-[var(--text-muted)]">
                      {t(hobby.subtitle)}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t(hobby.description)}
                </p>
              </div>

              {hobby.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {hobby.tags.map((tag, index) => (
                    <span
                      key={`${hobby.id}-tag-${index}`}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
                    >
                      {t(tag)}
                    </span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
