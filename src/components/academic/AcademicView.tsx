import { ArrowRight, Camera } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import { EducationSection } from './EducationSection';
import { HonorsSection } from './HonorsSection';
import { InterestsSection } from './InterestsSection';
import { NewsSection } from './NewsSection';
import { ProfileHero } from './ProfileHero';
import { PublicationsSection } from './PublicationsSection';

export function AcademicView() {
  const { setSpace, t } = useApp();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div
        id="about"
        className="grid scroll-mt-28 grid-cols-1 gap-8 md:scroll-mt-24 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10"
      >
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProfileHero variant="rail" />
        </div>

        <div className="min-w-0 space-y-12">
          <ProfileHero variant="about" />
          <NewsSection />
          <InterestsSection />
          <PublicationsSection />
          <HonorsSection />
          <EducationSection />

          <div className="border-t border-[var(--border-subtle)] pt-8">
            <button
              type="button"
              onClick={() => setSpace('personal')}
              className="group inline-flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-4 text-left shadow-[var(--shadow-card)] transition-all hover:border-[var(--accent-gallery)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gallery)] sm:w-auto sm:justify-start"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-gallery-soft)] text-[var(--accent-gallery)]">
                <Camera className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-gallery)]">
                {t(UI_COPY.academic.explorePersonalCta)}
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-gallery)]"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AcademicView;
