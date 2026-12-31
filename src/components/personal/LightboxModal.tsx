import { useEffect, useRef, useState } from 'react';
import {
  Aperture,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Crosshair,
  ExternalLink,
  Focus,
  Gauge,
  MapPin,
  Pause,
  Play,
  Radio,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import type { PhotoItem } from '../../types/site';

export function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

export function formatCoordinates(lat: number, lon: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
}

export function getOpenStreetMapUrl(lat: number, lon: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`;
}

interface LightboxModalProps {
  photos: PhotoItem[];
  currentIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const { t } = useApp();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [livePlaybackOverrides, setLivePlaybackOverrides] = useState<Record<string, boolean>>({});

  const photo = photos[currentIndex];
  const hasMultiple = photos.length > 1;
  const isLivePlaying = photo
    ? (livePlaybackOverrides[photo.id] ?? !prefersReducedMotion)
    : false;

  const handlePrevious = () => {
    if (!hasMultiple) return;
    onSelectIndex((currentIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    onSelectIndex((currentIndex + 1) % photos.length);
  };

  const handleToggleLive = () => {
    if (!photo?.liveVideoSrc) return;
    setLivePlaybackOverrides((prev) => ({
      ...prev,
      [photo.id]: !isLivePlaying,
    }));
  };

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && photos.length > 1) {
        event.preventDefault();
        onSelectIndex((currentIndex - 1 + photos.length) % photos.length);
      } else if (event.key === 'ArrowRight' && photos.length > 1) {
        event.preventDefault();
        onSelectIndex((currentIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, onClose, onSelectIndex, photos.length]);

  if (!photo) {
    return null;
  }

  const exif = photo.exif;
  const isoDisplay =
    exif?.iso !== undefined
      ? String(exif.iso).toUpperCase().startsWith('ISO')
        ? String(exif.iso)
        : `ISO ${exif.iso}`
      : undefined;

  const exifItems = [
    exif?.camera ? { key: 'camera', icon: Camera, value: exif.camera } : null,
    exif?.lens ? { key: 'lens', icon: Focus, value: exif.lens } : null,
    exif?.focalLength
      ? { key: 'focalLength', icon: Crosshair, value: exif.focalLength }
      : null,
    exif?.aperture
      ? { key: 'aperture', icon: Aperture, value: exif.aperture }
      : null,
    exif?.shutter ? { key: 'shutter', icon: Clock, value: exif.shutter } : null,
    isoDisplay ? { key: 'iso', icon: Gauge, value: isoDisplay } : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(photo.title)}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-3 backdrop-blur-md sm:p-6"
    >
      {/* Top darkroom bar */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3 text-white/80">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs text-white/90">
            {currentIndex + 1} / {photos.length}
          </span>

          {photo.liveVideoSrc && (
            <button
              type="button"
              onClick={handleToggleLive}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {isLivePlaying ? (
                <>
                  <Pause className="h-3 w-3 text-[#DE8566]" aria-hidden="true" />
                  <span>{t(UI_COPY.personal.pauseLive)}</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-[#DE8566]" aria-hidden="true" />
                  <span>{t(UI_COPY.personal.playLive)}</span>
                </>
              )}
            </button>
          )}

          <span className="hidden font-mono text-xs text-white/55 md:inline">
            {t(UI_COPY.personal.escToClose)}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t(UI_COPY.academic.close)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Main stage + metadata panel */}
      <div
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
        className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-stretch lg:gap-6"
      >
        {/* Framed media stage */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/50 p-2 sm:p-4">
          {hasMultiple && (
            <button
              type="button"
              onClick={handlePrevious}
              aria-label={t(UI_COPY.personal.previousPhoto)}
              className="absolute left-3 z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div className="relative flex max-h-full max-w-full items-center justify-center">
            {photo.liveVideoSrc && isLivePlaying ? (
              <video
                key={photo.id}
                src={photo.liveVideoSrc}
                poster={photo.src}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={t(photo.title)}
                className="max-h-[54vh] w-auto max-w-full rounded-lg object-contain shadow-2xl lg:max-h-[76vh]"
              />
            ) : (
              <img
                src={photo.src}
                alt={t(photo.title)}
                width={photo.width}
                height={photo.height}
                className="max-h-[54vh] w-auto max-w-full rounded-lg object-contain shadow-2xl lg:max-h-[76vh]"
              />
            )}

            {(photo.liveVideoSrc || photo.highlightBadge) && (
              <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                {photo.liveVideoSrc && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-md">
                    <Radio className="h-3 w-3 text-[#DE8566]" aria-hidden="true" />
                    <span>{t(UI_COPY.personal.liveBadge)}</span>
                  </span>
                )}
                {photo.highlightBadge && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-amber-100 backdrop-blur-md">
                    <Sparkles className="h-3 w-3 text-amber-300" aria-hidden="true" />
                    <span>{t(photo.highlightBadge)}</span>
                  </span>
                )}
              </div>
            )}

            {photo.isSample && (
              <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-md">
                {t(UI_COPY.personal.sampleBadge)}
              </span>
            )}
          </div>

          {hasMultiple && (
            <button
              type="button"
              onClick={handleNext}
              aria-label={t(UI_COPY.personal.nextPhoto)}
              className="absolute right-3 z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/90 backdrop-blur-sm transition-colors hover:bg-black/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Info, GPS & EXIF plate */}
        <aside className="flex max-h-[34vh] flex-col justify-between overflow-y-auto rounded-xl border border-white/10 bg-[#14171C]/95 p-5 text-[#F4F4F0] lg:max-h-[78vh]">
          <div>
            {photo.highlightBadge && (
              <p className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#DE8566]/35 bg-[#DE8566]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#EC9E82]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>{t(photo.highlightBadge)}</span>
              </p>
            )}

            <h2 className="font-serif text-xl font-medium tracking-tight text-white sm:text-2xl">
              {t(photo.title)}
            </h2>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-white/75">
              <span
                className="inline-flex items-center gap-1.5"
                title={t(UI_COPY.personal.locationLabel)}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DE8566]" aria-hidden="true" />
                <span>{t(photo.location)}</span>
              </span>
              {photo.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-white/50" aria-hidden="true" />
                  <span>{photo.date}</span>
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {t(photo.story)}
            </p>

            {photo.coordinates && (
              <div className="mt-5 border-t border-white/10 pt-4">
                <h3 className="mb-2 font-mono text-[11px] font-medium tracking-widest uppercase text-white/50">
                  {t(UI_COPY.personal.coordinatesLabel)}
                </h3>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/90">
                    <Compass className="h-3.5 w-3.5 shrink-0 text-[#DE8566]" aria-hidden="true" />
                    <span>
                      {formatCoordinates(photo.coordinates.lat, photo.coordinates.lon)}
                    </span>
                  </span>
                  <a
                    href={getOpenStreetMapUrl(photo.coordinates.lat, photo.coordinates.lon)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#EC9E82] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    <span>{t(UI_COPY.personal.openMap)}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {exifItems.length > 0 && (
              <div className="mt-5 border-t border-white/10 pt-4">
                <h3 className="mb-3 font-mono text-[11px] font-medium tracking-widest uppercase text-white/50">
                  {t(UI_COPY.personal.deviceInfo)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exifItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <span
                        key={item.key}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 font-mono text-xs text-white/90"
                      >
                        <IconComponent
                          className="h-3.5 w-3.5 shrink-0 text-[#DE8566]"
                          aria-hidden="true"
                        />
                        <span>{item.value}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {exifItems.length === 0 && !photo.coordinates && (
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/50">
                {t(UI_COPY.personal.noExifYet)}
              </p>
            )}
          </div>

          {hasMultiple && (
            <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handlePrevious}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(UI_COPY.personal.previousPhoto)}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-white/90 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <span>{t(UI_COPY.personal.nextPhoto)}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
