import { Aperture } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PHOTOS } from '../../data/gallery';
import { UI_COPY } from '../../data/i18n';
import { PERSONAL_PROFILE } from '../../data/personal';

export function PersonalHero() {
  const { t } = useApp();

  return (
    <section
      id="about-personal"
      className="scroll-mt-24 border-b border-[var(--border-subtle)] pb-10 sm:pb-12"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent-gallery)]">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-gallery)]"
              aria-hidden="true"
            />
            {t(UI_COPY.personal.spaceEyebrow)}
          </p>

          <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            {t(PERSONAL_PROFILE.title)}
          </h1>

          <p className="mt-2.5 font-serif text-lg italic text-[var(--text-secondary)] sm:text-xl">
            {t(PERSONAL_PROFILE.subtitle)}
          </p>

          <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t(PERSONAL_PROFILE.intro)}
          </p>
        </div>

        <div className="shrink-0 self-start sm:self-end">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 shadow-[var(--shadow-card)]">
            <Aperture
              className="h-4 w-4 text-[var(--accent-gallery)]"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
              {PHOTOS.length} {t(UI_COPY.personal.photoCountUnit)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
