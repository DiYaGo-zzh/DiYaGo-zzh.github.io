import { ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import { FieldNotesSection } from './FieldNotesSection';
import { HobbiesSection } from './HobbiesSection';
import { PersonalHero } from './PersonalHero';
import { PhotoGallery } from './PhotoGallery';

export function PersonalView() {
  const { setSpace, t } = useApp();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <PersonalHero />
      <PhotoGallery />
      <HobbiesSection />
      <FieldNotesSection />

      <div className="border-t border-[var(--border-subtle)] pt-8">
        <button
          type="button"
          onClick={() => setSpace('academic')}
          className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-academic)]"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>{t(UI_COPY.personal.backToAcademicCta)}</span>
        </button>
      </div>
    </div>
  );
}

export default PersonalView;
