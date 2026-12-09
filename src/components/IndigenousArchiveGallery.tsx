import { memo, useEffect, useMemo, useState } from 'react';
import { BookOpen, Compass, Maximize2, ShieldCheck } from 'lucide-react';
import {
  ARCHIVE_CATEGORY_TABS,
  INDIGENOUS_ARCHIVE_IMAGES,
  getArchiveImageThumbSrc,
  preloadArchiveImage,
  type ArchiveImageCategory,
  type IndigenousArchiveImage,
} from '../data/indigenousHistory';
import {
  TIMELINE_META_MAP,
  type HistoricalEraId,
  type TimelineEraId,
} from '../data/historicalMeta';

interface IndigenousArchiveGalleryProps {
  selectedEra: TimelineEraId;
  lockedHistoricalRegionId: string | null;
  lockedCountyId: string | null;
  onOpenLightbox: (imageId: string, contextImages: IndigenousArchiveImage[]) => void;
  onLocateOnMap: (eraId: HistoricalEraId, regionId: string) => void;
  onPrefetchHistorical?: () => void;
  onPrefetchLightbox?: () => void;
}

export const IndigenousArchiveGallery = memo(function IndigenousArchiveGallery({
  selectedEra,
  lockedHistoricalRegionId,
  lockedCountyId,
  onOpenLightbox,
  onLocateOnMap,
  onPrefetchHistorical,
  onPrefetchLightbox,
}: IndigenousArchiveGalleryProps) {
  const isModern = selectedEra === 'modern';
  const [scope, setScope] = useState<'contextual' | 'all'>(isModern ? 'all' : 'contextual');
  const [selectedCategory, setSelectedCategory] = useState<'全部' | ArchiveImageCategory>('全部');

  useEffect(() => {
    setScope(isModern ? 'all' : 'contextual');
  }, [selectedEra, isModern]);

  const currentEraLabel = !isModern ? TIMELINE_META_MAP[selectedEra].shortLabel : '現代臺灣';

  const contextualPool = useMemo(() => {
    if (isModern) {
      if (!lockedCountyId) return INDIGENOUS_ARCHIVE_IMAGES;
      const matching = INDIGENOUS_ARCHIVE_IMAGES.filter((img) =>
        img.countyIds.includes(lockedCountyId)
      );
      const others = INDIGENOUS_ARCHIVE_IMAGES.filter(
        (img) => !img.countyIds.includes(lockedCountyId)
      );
      return [...matching, ...others];
    }

    if (scope === 'all') return INDIGENOUS_ARCHIVE_IMAGES;

    const eraMatched = INDIGENOUS_ARCHIVE_IMAGES.filter((img) =>
      img.eraIds.includes(selectedEra)
    );
    if (lockedHistoricalRegionId) {
      const regionTop = eraMatched.filter((img) =>
        img.regionIds.includes(lockedHistoricalRegionId)
      );
      const rest = eraMatched.filter(
        (img) => !img.regionIds.includes(lockedHistoricalRegionId)
      );
      return [...regionTop, ...rest];
    }
    return eraMatched;
  }, [isModern, lockedCountyId, scope, selectedEra, lockedHistoricalRegionId]);

  const filteredImages = useMemo(() => {
    if (selectedCategory === '全部') return contextualPool;
    return contextualPool.filter((img) => img.category === selectedCategory);
  }, [contextualPool, selectedCategory]);

  const contextualEraCount = useMemo(
    () =>
      isModern
        ? INDIGENOUS_ARCHIVE_IMAGES.length
        : INDIGENOUS_ARCHIVE_IMAGES.filter((img) => img.eraIds.includes(selectedEra)).length,
    [isModern, selectedEra]
  );

  const isAustronesian = selectedEra === 'austronesian';
  const headerAccentText = isModern
    ? 'text-accent'
    : isAustronesian
      ? 'text-austronesian'
      : 'text-heritage';

  return (
    <section
      aria-label="原住民族歷史圖文典藏廊"
      className="mt-8 rounded-xl border border-line bg-surface p-5 shadow-editorial-sm sm:p-7"
    >
      {/* Header Row */}
      <div className="flex flex-col gap-4 border-b border-line pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className={`flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${headerAccentText}`}>
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-display-en">INDIGENOUS ARCHIVAL GALLERY · PUBLIC DOMAIN</span>
          </div>
          <h2 className="mt-1 font-serif-editorial text-xl font-bold tracking-[0.05em] text-fg sm:text-2xl">
            原住民族歷史圖文典藏廊
          </h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-fg-muted">
            精選 17 世紀荷蘭海圖與銅版畫、清代《新港文書》番契、牡丹社歷史寫真及日治時期人類學原版攝影，全數採用公眾領域（Public Domain）典藏，支援放大檢視考據與地圖座標連動。
          </p>
        </div>

        {/* Scope & Category Filter Controls */}
        <div className="flex flex-col items-start gap-2.5 lg:items-end">
          {!isModern && (
            <div className="inline-flex rounded-full border border-line bg-surface-subtle p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setScope('contextual')}
                aria-pressed={scope === 'contextual'}
                className={`cursor-pointer rounded-full px-3 py-1 tabular-nums font-medium transition-colors ${
                  scope === 'contextual'
                    ? isAustronesian
                      ? 'bg-austronesian text-on-accent'
                      : 'bg-heritage text-on-accent'
                    : 'text-fg-muted hover:text-fg'
                }`}
              >
                {currentEraLabel}關聯圖文（{contextualEraCount}）
              </button>
              <button
                type="button"
                onClick={() => setScope('all')}
                aria-pressed={scope === 'all'}
                className={`cursor-pointer rounded-full px-3 py-1 tabular-nums font-medium transition-colors ${
                  scope === 'all'
                    ? 'bg-primary text-on-primary'
                    : 'text-fg-muted hover:text-fg'
                }`}
              >
                跨時代全部典藏（{INDIGENOUS_ARCHIVE_IMAGES.length}）
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="圖文類別篩選">
            {ARCHIVE_CATEGORY_TABS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-fg text-fg-inverse'
                      : 'border border-line bg-surface-subtle/80 text-fg-muted hover:border-primary hover:text-fg'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredImages.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-line bg-surface-subtle/60 p-8 text-center text-xs text-fg-muted">
          目前篩選分類下無對應圖檔，請切換「跨時代全部典藏」或「全部」分類瀏覽全數 16 幅歷史文獻。
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredImages.map((img) => {
            const isCountyHighlighted = Boolean(
              isModern && lockedCountyId && img.countyIds.includes(lockedCountyId)
            );
            const isRegionHighlighted = Boolean(
              !isModern &&
                lockedHistoricalRegionId &&
                img.regionIds.includes(lockedHistoricalRegionId)
            );
            const targetEraId = img.eraIds[0];
            const targetRegionId = img.regionIds[0];
            const highlightBorderClass = isModern
              ? 'border-accent ring-1 ring-accent/30'
              : 'border-heritage ring-1 ring-heritage/30';
            const focusBadgeBg = isModern ? 'bg-accent' : 'bg-heritage';

            return (
              <article
                key={img.id}
                className={`group flex flex-col overflow-hidden rounded-lg border bg-surface-subtle/65 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-editorial-md ${
                  isCountyHighlighted || isRegionHighlighted
                    ? highlightBorderClass
                    : 'border-line hover:border-primary/60'
                }`}
              >
                {/* Image Frame */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(img.id, filteredImages)}
                  onMouseEnter={() => {
                    preloadArchiveImage(img);
                    onPrefetchLightbox?.();
                  }}
                  onFocus={() => {
                    preloadArchiveImage(img);
                    onPrefetchLightbox?.();
                  }}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-line bg-media-frame text-left"
                  aria-label={`放大檢視「${img.title}」`}
                >
                  <img
                    src={getArchiveImageThumbSrc(img)}
                    alt={img.title}
                    width={img.thumbWidth}
                    height={img.thumbHeight}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded bg-media-frame/85 px-2 py-0.5 text-[10px] font-medium text-on-media backdrop-blur-xs">
                    {img.category}
                  </span>
                  {(isCountyHighlighted || isRegionHighlighted) && (
                    <span
                      className={`absolute top-2.5 right-2.5 rounded px-2 py-0.5 text-[10px] font-semibold text-on-accent shadow-editorial-sm ${focusBadgeBg}`}
                    >
                      目前焦點關聯
                    </span>
                  )}
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded bg-surface/95 px-2 py-1 text-[10px] font-medium text-fg opacity-90 shadow-editorial-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>詳閱考據</span>
                  </span>
                </button>

                {/* Placard Body */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className={`font-display-en tabular-nums font-semibold tracking-[0.06em] ${headerAccentText}`}>
                        {img.year}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-primary">
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                        <span>Public Domain</span>
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif-editorial text-sm font-bold leading-snug text-fg line-clamp-2">
                      {img.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {img.peoples.slice(0, 2).map((p) => (
                        <span
                          key={p}
                          className="rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] font-medium text-fg-muted"
                        >
                          {p}
                        </span>
                      ))}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-fg-muted line-clamp-3">
                      {img.shortCaption}
                    </p>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-line/70 pt-3">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(img.id, filteredImages)}
                      onMouseEnter={() => {
                        preloadArchiveImage(img);
                        onPrefetchLightbox?.();
                      }}
                      onFocus={() => {
                        preloadArchiveImage(img);
                        onPrefetchLightbox?.();
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-fg transition-colors ${
                        isModern ? 'hover:text-accent' : 'hover:text-heritage'
                      }`}
                    >
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      <span>放大圖文</span>
                    </button>

                    {targetEraId && targetRegionId && (
                      <button
                        type="button"
                        onMouseEnter={onPrefetchHistorical}
                        onFocus={onPrefetchHistorical}
                        onClick={() => {
                          onLocateOnMap(targetEraId, targetRegionId);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-primary/30 bg-surface px-2.5 py-1 text-[11px] font-medium text-primary transition-colors hover:bg-primary hover:text-on-primary"
                      >
                        <Compass className="h-3 w-3" aria-hidden="true" />
                        <span>地圖定位</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
});
