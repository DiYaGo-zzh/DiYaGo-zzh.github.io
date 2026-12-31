import { BookOpen, Camera } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import type { SiteSpace } from '../../types/site';

interface SpaceSwitcherProps {
  compact?: boolean;
  onSelect?: () => void;
}

export function SpaceSwitcher({ compact = false, onSelect }: SpaceSwitcherProps) {
  const { space, setSpace, t } = useApp();

  const handleSwitch = (target: SiteSpace) => {
    setSpace(target);
    onSelect?.();
  };

  const baseButton = compact
    ? 'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]'
    : 'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]';

  return (
    <div
      role="group"
      aria-label={`${t(UI_COPY.nav.academic)} / ${t(UI_COPY.nav.personal)}`}
      className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-0.5"
    >
      <button
        type="button"
        onClick={() => handleSwitch('academic')}
        aria-pressed={space === 'academic'}
        className={`${baseButton} ${
          space === 'academic'
            ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs ring-1 ring-[var(--border-subtle)]'
            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
        }`}
      >
        <BookOpen
          className={`h-3.5 w-3.5 shrink-0 ${
            space === 'academic' ? 'text-[var(--accent-academic)]' : 'text-[var(--text-muted)]'
          }`}
          aria-hidden="true"
        />
        <span>{t(UI_COPY.nav.academic)}</span>
      </button>

      <button
        type="button"
        onClick={() => handleSwitch('personal')}
        aria-pressed={space === 'personal'}
        className={`${baseButton} ${
          space === 'personal'
            ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs ring-1 ring-[var(--border-subtle)]'
            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
        }`}
      >
        <Camera
          className={`h-3.5 w-3.5 shrink-0 ${
            space === 'personal' ? 'text-[var(--accent-gallery)]' : 'text-[var(--text-muted)]'
          }`}
          aria-hidden="true"
        />
        <span>{t(UI_COPY.nav.personal)}</span>
      </button>
    </div>
  );
}
