import type { ReactNode } from 'react';
import { ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ACADEMIC_PROFILE } from '../../data/academic';
import { UI_COPY } from '../../data/i18n';
import type { ProfileLink } from '../../types/site';

function ScholarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M12 3L2 9l10 6 10-6-10-6Z" />
      <path d="M6 12v5c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5v-5" />
      <path d="M22 9v6" />
    </svg>
  );
}

function OrcidIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 10.5v5" />
      <circle cx="8.5" cy="7.7" r="0.6" fill="currentColor" />
      <path d="M12 10.5h2a2.5 2.5 0 0 1 0 5h-2v-5Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function getLinkIcon(id: ProfileLink['id']) {
  switch (id) {
    case 'email':
      return <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'scholar':
      return <ScholarIcon />;
    case 'orcid':
      return <OrcidIcon />;
    case 'github':
      return <GitHubIcon />;
    case 'cv':
      return <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

function renderBioParagraph(text: string): ReactNode {
  const targets: Array<{ match: string; url: string }> = [
    { match: 'Prof. Hanzi Wang', url: ACADEMIC_PROFILE.advisors.current.url },
    { match: '王菡子教授', url: ACADEMIC_PROFILE.advisors.current.url },
    { match: 'Prof. Wenbin Qian', url: ACADEMIC_PROFILE.advisors.previous.url },
    { match: '钱文彬教授', url: ACADEMIC_PROFILE.advisors.previous.url },
  ];

  const pattern = new RegExp(
    `(${targets.map((item) => item.match.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
    'g',
  );

  const parts = text.split(pattern);
  const nodes: ReactNode[] = [];
  let skipLeading = 0;

  for (let idx = 0; idx < parts.length; idx += 1) {
    const rawPart = parts[idx];
    const part = skipLeading > 0 ? rawPart.slice(skipLeading) : rawPart;
    skipLeading = 0;

    if (!part) {
      continue;
    }

    const target = targets.find((item) => item.match === part);
    if (!target) {
      nodes.push(part);
      continue;
    }

    const nextPart = parts[idx + 1] ?? '';
    const punctMatch = nextPart.match(/^([.,。，；;：:!?！？]+)/);
    const trailingPunct = punctMatch ? punctMatch[1] : '';
    skipLeading = trailingPunct.length;

    nodes.push(
      <span key={`${part}-${idx}`} className="whitespace-nowrap">
        <a
          href={target.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline font-medium text-[var(--accent-academic)] underline decoration-[var(--accent-academic)]/45 underline-offset-4 transition-colors hover:text-[var(--accent-academic-hover)] hover:decoration-[var(--accent-academic-hover)]"
        >
          {part}
          <ArrowUpRight className="ml-0.5 inline h-3 w-3 -translate-y-0.5" aria-hidden="true" />
        </a>
        {trailingPunct}
      </span>,
    );
  }

  return nodes;
}

interface ProfileHeroProps {
  variant?: 'rail' | 'about' | 'full';
}

export function ProfileHero({ variant = 'full' }: ProfileHeroProps) {
  const { locale, t } = useApp();
  const emailLink = ACADEMIC_PROFILE.links.find((item) => item.id === 'email');

  const railBlock = (
    <aside className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-start lg:flex-col lg:items-start">
        <img
          src={ACADEMIC_PROFILE.avatar}
          alt={t(ACADEMIC_PROFILE.name)}
          width={176}
          height={176}
          className="h-24 w-24 shrink-0 rounded-2xl border border-[var(--border-subtle)] object-cover object-top sm:h-28 sm:w-28 lg:h-40 lg:w-40"
        />

        <div className="w-full min-w-0 flex-1">
          <p className="font-mono text-xs font-medium tracking-wider uppercase text-[var(--accent-academic)]">
            @{ACADEMIC_PROFILE.handle}
          </p>

          <h1 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {locale === 'en' ? (
              <>
                {ACADEMIC_PROFILE.name.en}
                <span className="mt-0.5 block text-lg font-normal text-[var(--text-muted)]">
                  {ACADEMIC_PROFILE.name.zh}
                </span>
              </>
            ) : (
              <>
                {ACADEMIC_PROFILE.name.zh}
                <span className="mt-0.5 block text-lg font-normal text-[var(--text-muted)]">
                  {ACADEMIC_PROFILE.name.en}
                </span>
              </>
            )}
          </h1>

          <p className="mt-2.5 w-full text-sm font-medium leading-snug text-[var(--text-primary)]">
            {t(ACADEMIC_PROFILE.role)}
          </p>
          <p className="mt-1.5 w-full break-words text-xs leading-[1.65] text-[var(--text-secondary)]">
            {t(ACADEMIC_PROFILE.affiliation)}
          </p>

          <p className="mt-3 inline-flex w-full items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-academic)]" aria-hidden="true" />
            <span>{t(ACADEMIC_PROFILE.location)}</span>
          </p>

          {emailLink?.displayText && (
            <p className="mt-1.5 w-full truncate font-mono text-xs text-[var(--text-muted)]">
              <a
                href={emailLink.href}
                className="transition-colors hover:text-[var(--accent-academic)]"
              >
                {emailLink.displayText}
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex flex-wrap gap-2">
          {ACADEMIC_PROFILE.links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              title={link.displayText ?? t(link.label)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-academic)] hover:text-[var(--accent-academic)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-academic)]"
            >
              {getLinkIcon(link.id)}
              <span>{t(link.label)}</span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );

  const aboutBlock = (
    <section aria-labelledby="about-heading">
      <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <h2
          id="about-heading"
          className="font-serif text-xl font-medium tracking-tight text-[var(--text-primary)]"
        >
          {t(UI_COPY.academic.aboutHeading)}
        </h2>
      </div>

      <div className="space-y-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
        {ACADEMIC_PROFILE.bioParagraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-[15px] leading-[1.8] text-[var(--text-secondary)]"
          >
            {renderBioParagraph(t(paragraph))}
          </p>
        ))}

        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
          {[ACADEMIC_PROFILE.advisors.current, ACADEMIC_PROFILE.advisors.previous].map(
            (advisor) => (
              <div key={advisor.url} className="inline-flex items-center gap-1.5">
                <span className="font-medium text-[var(--text-secondary)]">
                  {t(advisor.label)}:
                </span>
                <a
                  href={advisor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[var(--accent-academic)] underline decoration-[var(--accent-academic)]/40 underline-offset-4 transition-colors hover:text-[var(--accent-academic-hover)]"
                >
                  <span>{t(advisor.name)}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );

  if (variant === 'rail') {
    return railBlock;
  }

  if (variant === 'about') {
    return aboutBlock;
  }

  return (
    <div id="about" className="grid scroll-mt-28 gap-8 md:scroll-mt-24 lg:grid-cols-[280px_minmax(0,1fr)]">
      {railBlock}
      {aboutBlock}
    </div>
  );
}
