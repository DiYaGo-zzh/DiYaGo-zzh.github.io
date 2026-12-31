import { useEffect, useRef } from 'react';
import {
  Aperture,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crosshair,
  Focus,
  Gauge,
  MapPin,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_COPY } from '../../data/i18n';
import type { PhotoItem } from '../../types/site';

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
  const photo = photos[currentIndex];
  const hasMultiple = photos.length > 1;

  const handlePrevious = () => {
    if (!hasMultiple) return;
    onSelectIndex((currentIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    onSelectIndex((currentIndex + 1) % photos.length);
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
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs text-white/90">
            {currentIndex + 1} / {photos.length}
          </span>
          <span className="hidden font-mono text-xs text-white/55 sm:inline">
            {t(UI_COPY.personal.escToClose)}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t(UI_COPY.academic.close)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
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
        className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_330px] lg:items-stretch lg:gap-6"
      >
        {/* Framed image stage */}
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
            <img
              src={photo.src}
              alt={t(photo.title)}
              width={photo.width}
              height={photo.height}
              className="max-h-[54vh] w-auto max-w-full rounded-lg object-contain shadow-2xl lg:max-h-[76vh]"
            />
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

        {/* Info & EXIF plate */}
        <aside className="flex max-h-[34vh] flex-col justify-between overflow-y-auto rounded-xl border border-white/10 bg-[#14171C]/95 p-5 text-[#F4F4F0] lg:max-h-[78vh]">
          <div>
            <h2 className="font-serif text-xl font-medium tracking-tight text-white sm:text-2xl">
              {t(photo.title)}
            </h2>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#DE8566]" aria-hidden="true" />
                {t(photo.location)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-white/50" aria-hidden="true" />
                {photo.date}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {t(photo.story)}
            </p>

            {exifItems.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-4">
                <h3 className="mb-3 font-mono text-[11px] font-medium tracking-widest uppercase text-white/50">
                  {t(UI_COPY.personal.cameraInfo)}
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
