import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';

export function Footer() {
  const { space, setSpace, t } = useApp();
  const isAcademic = space === 'academic';

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm text-[var(--text-secondary)]">{t(UI_COPY.footer.copyright)}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {t(UI_COPY.footer.publicAccessNote)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSpace(isAcademic ? 'personal' : 'academic')}
          className={`group inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isAcademic
              ? 'hover:border-[var(--accent-gallery)] hover:text-[var(--accent-gallery)] focus-visible:outline-[var(--accent-gallery)]'
              : 'hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-[var(--accent-academic)]'
          }`}
        >
          <span>
            {t(isAcademic ? UI_COPY.footer.switchToPersonal : UI_COPY.footer.switchToAcademic)}
          </span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
