import { useState, type MouseEvent } from 'react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import type { LocalizedText } from '../../types/site';
import { SpaceSwitcher } from './SpaceSwitcher';

interface NavJumpItem {
  id: string;
  label: LocalizedText;
}

export function Header() {
  const { locale, toggleLocale, theme, cycleTheme, space, setSpace, t } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sectionJumps: NavJumpItem[] =
    space === 'academic'
      ? [
          { id: 'about', label: UI_COPY.nav.about },
          { id: 'news', label: UI_COPY.nav.news },
          { id: 'publications', label: UI_COPY.nav.publications },
          { id: 'honors', label: UI_COPY.nav.honors },
          { id: 'education', label: UI_COPY.nav.education },
        ]
      : [
          { id: 'gallery', label: UI_COPY.nav.gallery },
          { id: 'hobbies', label: UI_COPY.nav.hobbies },
          { id: 'notes', label: UI_COPY.nav.notes },
        ];

  const themeMeta =
    theme === 'light'
      ? { Icon: Sun, label: t(UI_COPY.nav.themeLight) }
      : theme === 'dark'
        ? { Icon: Moon, label: t(UI_COPY.nav.themeDark) }
        : { Icon: Monitor, label: t(UI_COPY.nav.themeSystem) };

  const ThemeIcon = themeMeta.Icon;

  const handleJump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBrandClick = () => {
    setMobileMenuOpen(false);
    if (space !== 'academic') {
      setSpace('academic');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--bg-primary)]/75">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={handleBrandClick}
              className="group inline-flex items-center gap-2 rounded-md py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full transition-colors ${
                  space === 'academic'
                    ? 'bg-[var(--accent-academic)]'
                    : 'bg-[var(--accent-gallery)]'
                }`}
              />
              <span className="font-serif text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                DiYaGo
              </span>
            </button>

            <div className="hidden md:flex">
              <SpaceSwitcher />
            </div>
          </div>

          <nav
            aria-label="Section navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {sectionJumps.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleJump(event, item.id)}
                className="rounded-md px-2.5 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t(UI_COPY.nav.toggleLanguage)}
              title={t(UI_COPY.nav.toggleLanguage)}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
            >
              <span
                className={
                  locale === 'en'
                    ? 'font-semibold text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)]'
                }
              >
                EN
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>
              <span
                className={
                  locale === 'zh'
                    ? 'font-semibold text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)]'
                }
              >
                中文
              </span>
            </button>

            <button
              type="button"
              onClick={cycleTheme}
              aria-label={themeMeta.label}
              title={themeMeta.label}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
            >
              <ThemeIcon className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Always-accessible compact SpaceSwitcher on small screens */}
        <div className="flex justify-center border-t border-[var(--border-subtle)]/70 py-2 md:hidden">
          <SpaceSwitcher compact onSelect={() => setMobileMenuOpen(false)} />
        </div>
      </div>

      {/* Collapsible mobile section links */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 lg:hidden">
          <nav
            aria-label="Mobile section navigation"
            className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-3 sm:px-6"
          >
            {sectionJumps.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleJump(event, item.id)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
