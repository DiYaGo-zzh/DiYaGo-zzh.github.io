import { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, Compass, Info, MapPin, Radio, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GALLERY_CATEGORIES, PHOTOS } from '../../data/gallery';
import { UI_COPY } from '../../data/i18n';
import type { PhotoCategory } from '../../types/site';
import {
  formatCoordinates,
  LightboxModal,
  usePrefersReducedMotion,
} from './LightboxModal';

interface LiveVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

function LiveVideo({ src, poster, label, className }: LiveVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (typeof IntersectionObserver !== 'function') {
      void video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '120px 0px', threshold: 0.05 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={label}
      className={className}
    />
  );
}

export function PhotoGallery() {
  const { t } = useApp();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>('all');
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') {
      return PHOTOS;
    }
    return PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<PhotoCategory, number> = {
      all: PHOTOS.length,
      coast: 0,
      mountain: 0,
      night: 0,
      urban: 0,
    };
    for (const photo of PHOTOS) {
      counts[photo.category] += 1;
    }
    return counts;
  }, []);

  const selectedIndex = useMemo(() => {
    if (!selectedPhotoId) return -1;
    return filteredPhotos.findIndex((photo) => photo.id === selectedPhotoId);
  }, [filteredPhotos, selectedPhotoId]);

  const handleCategoryChange = (category: PhotoCategory) => {
    setActiveCategory(category);
    setSelectedPhotoId(null);
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-b border-[var(--border-subtle)] py-12 sm:py-14"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t(UI_COPY.personal.galleryHeading)}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {t(UI_COPY.personal.gallerySubheading)}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t(UI_COPY.personal.galleryHeading)}
          className="flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count = categoryCounts[category.id] ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gallery)] ${
                  isActive
                    ? 'border-[var(--accent-gallery)] bg-[var(--accent-gallery)] text-white shadow-xs'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{t(category.label)}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? 'text-white/80' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle gallery notice banner */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/75 px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gallery)]"
          aria-hidden="true"
        />
        <p>{t(UI_COPY.personal.sampleNotice)}</p>
      </div>

      {/* Adaptive Masonry Grid */}
      <div className="mt-7 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filteredPhotos.map((photo) => {
          const fallbackHardware = !photo.exif?.focalLength
            ? (photo.exif?.camera ?? photo.exif?.lens)
            : undefined;

          return (
            <figure key={photo.id} className="mb-5 block w-full break-inside-avoid">
              <button
                type="button"
                onClick={() => setSelectedPhotoId(photo.id)}
                aria-label={`${t(photo.title)} — ${t(photo.location)}`}
                className="group block w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-left shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gallery)]"
              >
                <div
                  className="relative w-full overflow-hidden bg-[var(--bg-subtle)]"
                  style={
                    photo.width > 0 && photo.height > 0
                      ? { aspectRatio: `${photo.width} / ${photo.height}` }
                      : undefined
                  }
                >
                  {photo.liveVideoSrc && !prefersReducedMotion ? (
                    <LiveVideo
                      src={photo.liveVideoSrc}
                      poster={photo.src}
                      label={t(photo.title)}
                      className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <img
                      src={photo.src}
                      alt={t(photo.title)}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}

                  {(photo.liveVideoSrc || photo.highlightBadge) && (
                    <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                      {photo.liveVideoSrc && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-md">
                          <Radio className="h-3 w-3 text-[#DE8566]" aria-hidden="true" />
                          <span>{t(UI_COPY.personal.liveBadge)}</span>
                        </span>
                      )}
                      {photo.highlightBadge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-amber-100 backdrop-blur-md">
                          <Sparkles className="h-3 w-3 text-amber-300" aria-hidden="true" />
                          <span>{t(photo.highlightBadge)}</span>
                        </span>
                      )}
                    </div>
                  )}

                  {photo.isSample && (
                    <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-md">
                      {t(UI_COPY.personal.sampleBadge)}
                    </span>
                  )}
                </div>

                <figcaption className="px-4 py-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-base font-medium leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gallery)]">
                      {t(photo.title)}
                    </h3>
                    {photo.exif?.focalLength && (
                      <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        {photo.exif.focalLength}
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                    <span className="inline-flex min-w-0 items-center gap-1 truncate">
                      <MapPin
                        className="h-3 w-3 shrink-0 text-[var(--accent-gallery)]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{t(photo.location)}</span>
                    </span>
                    {photo.date && (
                      <span className="shrink-0 font-mono text-[11px]">{photo.date}</span>
                    )}
                  </div>

                  {photo.coordinates && (
                    <p className="mt-1.5 flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                      <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>
                        {formatCoordinates(photo.coordinates.lat, photo.coordinates.lon)}
                      </span>
                    </p>
                  )}

                  {fallbackHardware && (
                    <p className="mt-1.5 flex items-center gap-1 truncate font-mono text-[10px] text-[var(--text-muted)]">
                      <Camera className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{fallbackHardware}</span>
                    </p>
                  )}
                </figcaption>
              </button>
            </figure>
          );
        })}
      </div>

      {selectedIndex >= 0 && (
        <LightboxModal
          photos={filteredPhotos}
          currentIndex={selectedIndex}
          onClose={() => setSelectedPhotoId(null)}
          onSelectIndex={(index) => {
            const next = filteredPhotos[index];
            if (next) {
              setSelectedPhotoId(next.id);
            }
          }}
        />
      )}
    </section>
  );
}
