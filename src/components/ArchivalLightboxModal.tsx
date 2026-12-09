import { useEffect } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  getArchiveImageSrc,
  preloadArchiveImage,
  type IndigenousArchiveImage,
} from '../data/indigenousHistory';
import {
  TIMELINE_META_MAP,
  getHistoricalRegionMeta,
  type HistoricalEraId,
} from '../data/historicalMeta';

interface ArchivalLightboxModalProps {
  image: IndigenousArchiveImage | null;
  images: IndigenousArchiveImage[];
  onClose: () => void;
  onSelectImage: (imageId: string) => void;
  onLocateOnMap?: (eraId: HistoricalEraId, regionId: string) => void;
}

export function ArchivalLightboxModal({
  image,
  images,
  onClose,
  onSelectImage,
  onLocateOnMap,
}: ArchivalLightboxModalProps) {
  const currentIndex = image ? images.findIndex((item) => item.id === image.id) : -1;

  useEffect(() => {
    if (!image) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && images.length > 1 && currentIndex !== -1) {
        e.preventDefault();
        const prevIdx = (currentIndex - 1 + images.length) % images.length;
        onSelectImage(images[prevIdx].id);
      } else if (e.key === 'ArrowRight' && images.length > 1 && currentIndex !== -1) {
        e.preventDefault();
        const nextIdx = (currentIndex + 1) % images.length;
        onSelectImage(images[nextIdx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, images, currentIndex, onClose, onSelectImage]);

  useEffect(() => {
    if (!image || images.length <= 1 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    const nextIdx = (currentIndex + 1) % images.length;
    preloadArchiveImage(images[prevIdx]);
    preloadArchiveImage(images[nextIdx]);
  }, [image, images, currentIndex]);

  const primaryEraId = image?.eraIds[0];
  const primaryRegionId = image?.regionIds[0];
  const primaryEra = primaryEraId ? TIMELINE_META_MAP[primaryEraId] : null;
  const primaryRegion = primaryEraId
    ? getHistoricalRegionMeta(primaryEraId, primaryRegionId)
    : null;

  return (
    <AnimatePresence>
      {image && (
        <m.div
          key="archival-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label={`歷史圖文考據：${image.title}`}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <m.div
            key={image.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-line-strong bg-surface shadow-editorial-lg lg:grid lg:grid-cols-12"
          >
            {/* Close & Counter Bar (Top-Right) */}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              {images.length > 1 && currentIndex !== -1 && (
                <span className="rounded border border-line bg-surface/95 px-2.5 py-1 font-display-en tabular-nums text-xs font-semibold text-fg-muted shadow-editorial-sm">
                  {currentIndex + 1} / {images.length}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="關閉圖文考據燈箱"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface/95 text-fg shadow-editorial-sm transition-colors hover:border-heritage hover:bg-heritage hover:text-on-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Left Column: High-Resolution Archival Image */}
            <div className="relative flex min-h-[260px] items-center justify-center bg-media-frame p-4 sm:min-h-[360px] sm:p-6 lg:col-span-7 lg:min-h-[540px]">
              <img
                src={getArchiveImageSrc(image)}
                alt={image.title}
                width={image.width}
                height={image.height}
                decoding="async"
                className="max-h-[44vh] w-auto max-w-full rounded-lg border border-on-media/20 object-contain shadow-editorial-lg lg:max-h-[78vh]"
              />

              {images.length > 1 && currentIndex !== -1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx = (currentIndex - 1 + images.length) % images.length;
                      onSelectImage(images[prevIdx].id);
                    }}
                    aria-label="上一幅歷史圖片"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-on-media/30 bg-media-frame/80 text-on-media backdrop-blur-sm transition-colors hover:bg-heritage hover:text-on-accent"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (currentIndex + 1) % images.length;
                      onSelectImage(images[nextIdx].id);
                    }}
                    aria-label="下一幅歷史圖片"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-on-media/30 bg-media-frame/80 text-on-media backdrop-blur-sm transition-colors hover:bg-heritage hover:text-on-accent"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Right Column: Archival Metadata & Essay */}
            <div className="flex flex-col justify-between overflow-y-auto p-5 sm:p-7 lg:col-span-5 lg:max-h-[92vh]">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-16">
                  <span className="inline-flex items-center gap-1 rounded border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    <span>{image.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-line bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-fg-muted">
                    <ShieldCheck className="h-3 w-3 text-primary" aria-hidden="true" />
                    <span>{image.license}</span>
                  </span>
                </div>

                <div className="mt-3 font-display-en tabular-nums text-xs font-semibold tracking-[0.14em] text-heritage uppercase">
                  {image.year}
                </div>

                <h2 className="mt-1 font-serif-editorial text-xl font-bold leading-snug text-fg sm:text-2xl">
                  {image.title}
                </h2>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {image.peoples.map((people) => (
                    <span
                      key={people}
                      className="rounded border border-austronesian/30 bg-austronesian/10 px-2 py-0.5 text-[11px] font-medium text-austronesian"
                    >
                      {people}
                    </span>
                  ))}
                </div>

                <dl className="mt-4 space-y-1.5 rounded-lg border border-line bg-surface-subtle/80 p-3 text-xs">
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-fg">作者／來源：</dt>
                    <dd className="text-fg-muted">{image.creator}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-fg">典藏機構：</dt>
                    <dd className="text-fg-muted">{image.archive}</dd>
                  </div>
                </dl>

                <div className="mt-4">
                  <h3 className="text-xs font-semibold tracking-[0.1em] text-fg uppercase">
                    歷史脈絡與圖文考據
                  </h3>
                  <p className="mt-2 text-sm leading-[1.8] text-fg-muted">
                    {image.historicalContext}
                  </p>
                </div>

                {/* Terroir Note Box */}
                <div className="mt-4 rounded-lg border border-primary/25 bg-primary/[0.06] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                    <Sparkles className="h-3.5 w-3.5 text-heritage" aria-hidden="true" />
                    <span>原鄉風土與生活物產筆記</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-fg">
                    {image.terroirNote}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                {onLocateOnMap && primaryEra && primaryRegion && (
                  <button
                    type="button"
                    onClick={() => {
                      onLocateOnMap(primaryEra.id as HistoricalEraId, primaryRegion.regionId);
                      onClose();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-on-primary shadow-editorial-sm transition-colors hover:bg-primary-hover"
                  >
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      地圖定位：{primaryEra.shortLabel} · {primaryRegion.stampText}
                    </span>
                  </button>
                )}

                <a
                  href={image.commonsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:text-heritage"
                >
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>Wikimedia Commons 原始典藏</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export default ArchivalLightboxModal;
