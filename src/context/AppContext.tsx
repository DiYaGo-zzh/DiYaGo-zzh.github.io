import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  Locale,
  LocalizedText,
  ResolvedTheme,
  SiteSpace,
  ThemeMode,
} from '../types/site';

interface AppContextValue {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  toggleLocale: () => void;
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (nextTheme: ThemeMode) => void;
  cycleTheme: () => void;
  space: SiteSpace;
  setSpace: (nextSpace: SiteSpace, anchor?: string) => void;
  t: (text: LocalizedText) => string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_LOCALE_KEY = 'locale';
const STORAGE_THEME_KEY = 'theme';

function readInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_LOCALE_KEY);
    if (saved === 'en' || saved === 'zh') {
      return saved;
    }
    if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('zh')) {
      return 'zh';
    }
  } catch {
    // Ignore storage or navigator access errors
  }
  return 'en';
}

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'system';
}

function readSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getSpaceFromPathname(pathname: string): SiteSpace {
  const normalized = pathname.toLowerCase();
  if (normalized === '/gallery' || normalized.startsWith('/gallery/')) {
    return 'personal';
  }
  return 'academic';
}

function getPathForSpace(space: SiteSpace): string {
  return space === 'personal' ? '/gallery/' : '/';
}

function getPageTitle(space: SiteSpace, locale: Locale): string {
  if (space === 'personal') {
    return locale === 'zh'
      ? '郑智鸿 (DiYaGo) — 摄影与生活'
      : 'DiYaGo — Photography & Life | Zhihong Zheng';
  }
  return locale === 'zh'
    ? '郑智鸿 (DiYaGo) — 学术主页'
    : 'DiYaGo — Zhihong Zheng (郑智鸿)';
}

function scrollToTarget(anchor?: string): void {
  const cleanAnchor = anchor?.replace(/^#/, '').trim();
  if (!cleanAnchor) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  let attempts = 0;
  const maxAttempts = 12;

  const tryScroll = () => {
    const element = document.getElementById(cleanAnchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    attempts += 1;
    if (attempts < maxAttempts) {
      window.requestAnimationFrame(tryScroll);
    }
  };

  window.requestAnimationFrame(tryScroll);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(readSystemTheme);
  const [space, setSpaceState] = useState<SiteSpace>(() =>
    typeof window !== 'undefined' ? getSpaceFromPathname(window.location.pathname) : 'academic',
  );

  const resolvedTheme: ResolvedTheme = theme === 'system' ? systemTheme : theme;

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem(STORAGE_LOCALE_KEY, nextLocale);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === 'en' ? 'zh' : 'en';
      try {
        window.localStorage.setItem(STORAGE_LOCALE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const cycleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode =
        prev === 'light' ? 'dark' : prev === 'dark' ? 'system' : 'light';
      try {
        window.localStorage.setItem(STORAGE_THEME_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const setSpace = useCallback(
    (nextSpace: SiteSpace, anchor?: string) => {
      const targetPath = getPathForSpace(nextSpace);
      const cleanAnchor = anchor?.replace(/^#/, '').trim();
      const targetUrl = cleanAnchor ? `${targetPath}#${cleanAnchor}` : targetPath;

      if (nextSpace !== space || window.location.pathname !== targetPath) {
        window.history.pushState({ space: nextSpace }, '', targetUrl);
      } else if (cleanAnchor && window.location.hash !== `#${cleanAnchor}`) {
        window.history.replaceState({ space: nextSpace }, '', targetUrl);
      }

      setSpaceState(nextSpace);
      scrollToTarget(cleanAnchor);
    },
    [space],
  );

  // Sync html[lang] attribute
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [locale]);

  // Subscribe to OS color scheme changes when in system mode (or keep state fresh)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const updateSystemTheme = () => {
      setSystemTheme(mediaQuery.matches ? 'dark' : 'light');
    };

    updateSystemTheme();

    if (theme !== 'system') {
      return;
    }

    mediaQuery.addEventListener('change', updateSystemTheme);
    return () => {
      mediaQuery.removeEventListener('change', updateSystemTheme);
    };
  }, [theme]);

  // Sync .dark class on documentElement
  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
  }, [resolvedTheme]);

  // Sync document.title with active space & locale
  useEffect(() => {
    document.title = getPageTitle(space, locale);
  }, [space, locale]);

  // Handle browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const nextSpace = getSpaceFromPathname(window.location.pathname);
      setSpaceState(nextSpace);

      const hashAnchor = window.location.hash.replace(/^#/, '').trim();
      if (hashAnchor) {
        scrollToTarget(hashAnchor);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Scroll to initial hash if loaded directly on a deep anchor
  useEffect(() => {
    const initialAnchor = window.location.hash.replace(/^#/, '').trim();
    if (initialAnchor) {
      scrollToTarget(initialAnchor);
    }
  }, []);

  const t = useCallback((text: LocalizedText) => text[locale], [locale]);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      theme,
      resolvedTheme,
      setTheme,
      cycleTheme,
      space,
      setSpace,
      t,
    }),
    [locale, setLocale, toggleLocale, theme, resolvedTheme, setTheme, cycleTheme, space, setSpace, t],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
