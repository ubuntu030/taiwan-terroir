import { memo } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Feather,
  Landmark,
  Lock,
  LockOpen,
  Maximize2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { HistoricalEraProfile, HistoricalRegion } from '../data/historicalEras';
import { ERA_INDIGENOUS_PERSPECTIVES } from '../data/historicalIndigenousData';
import {
  getArchiveImageThumbSrc,
  getEraIndigenousImages,
  preloadArchiveImage,
  type IndigenousArchiveImage,
} from '../data/indigenousHistory';
import { TAIWAN_COUNTIES } from '../data/taiwanCounties';
import { adaptAccentColor } from '../utils/themeColors';
import { StampBadge } from './StampBadge';

interface HistoricalDetailPanelProps {
  era: HistoricalEraProfile;
  activeRegion: HistoricalRegion | null;
  isLocked: boolean;
  highlightedImageId?: string | null;
  onUnlock: () => void;
  onSelectRegion: (regionId: string) => void;
  onHoverRegion: (regionId: string | null) => void;
  onStepRegion: (direction: 'prev' | 'next') => void;
  onJumpToModernCounty: (countyId: string) => void;
  onOpenLightbox: (imageId: string, contextImages: IndigenousArchiveImage[]) => void;
  onPrefetchLightbox?: () => void;
}

export const HistoricalDetailPanel = memo(function HistoricalDetailPanel({
  era,
  activeRegion,
  isLocked,
  highlightedImageId,
  onUnlock,
  onSelectRegion,
  onHoverRegion,
  onStepRegion,
  onJumpToModernCounty,
  onOpenLightbox,
  onPrefetchLightbox,
}: HistoricalDetailPanelProps) {
  const { theme } = useTheme();
  const adaptedAccent = activeRegion
    ? adaptAccentColor(activeRegion.accentColor, theme)
    : undefined;

  const eraPerspective = ERA_INDIGENOUS_PERSPECTIVES[era.id];
  const regionNote = activeRegion ? eraPerspective.regionNotes[activeRegion.id] : undefined;
  const relatedImages = (() => {
    const base = getEraIndigenousImages(era.id, activeRegion?.id);
    if (!highlightedImageId) return base;
    const hit = base.find((img) => img.id === highlightedImageId);
    if (!hit) return base;
    return [hit, ...base.filter((img) => img.id !== highlightedImageId)];
  })();
  const featuredImages = relatedImages.slice(0, 2);
  const isAustronesian = era.id === 'austronesian';
  const eraAccentText = isAustronesian ? 'text-austronesian' : 'text-heritage';
  const eraAccentBorder = isAustronesian ? 'border-austronesian/30' : 'border-heritage/30';
  const eraAccentBg = isAustronesian ? 'bg-austronesian/10' : 'bg-heritage/10';
  const eraAccentDotBg = isAustronesian ? 'bg-austronesian' : 'bg-heritage';
  const eraHoverBorder = isAustronesian ? 'hover:border-austronesian' : 'hover:border-heritage';
  const eraHoverText = isAustronesian ? 'hover:text-austronesian' : 'hover:text-heritage';

  return (
    <aside
      aria-label={`${era.label}歷史詳情與古地圖考據`}
      className="flex flex-col rounded-xl border border-line bg-surface p-5 shadow-editorial-md sm:p-7"
    >
      <AnimatePresence mode="wait">
        {activeRegion && adaptedAccent ? (
          <m.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex flex-col"
          >
            {/* Status & Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {isLocked ? (
                  <button
                    type="button"
                    onClick={onUnlock}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/15"
                  >
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>已鎖定 · 點此解除</span>
                  </button>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium ${eraAccentBorder} ${eraAccentBg} ${eraAccentText}`}
                  >
                    <LockOpen className="h-3 w-3" aria-hidden="true" />
                    <span>即時預覽 · 點擊地圖可鎖定</span>
                  </span>
                )}

                {isLocked && (
                  <button
                    type="button"
                    onClick={onUnlock}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-surface-subtle px-2.5 py-1 text-xs text-fg-muted transition-colors hover:border-primary hover:text-fg"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>回朝代總覽</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onStepRegion('prev')}
                  aria-label="上一個歷史轄區"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface-subtle text-fg transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onStepRegion('next')}
                  aria-label="下一個歷史轄區"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface-subtle text-fg transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Region Masthead */}
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: adaptedAccent }}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums text-xs font-medium tracking-[0.1em] text-fg-muted">
                    {era.label}（{era.years}）
                  </span>
                </div>
                <h2 className="mt-1.5 font-serif-editorial text-2xl font-bold tracking-[0.04em] text-fg sm:text-[1.85rem]">
                  {activeRegion.name}
                </h2>
                <p className="font-display-en text-sm italic tracking-[0.05em] text-fg-muted">
                  {activeRegion.englishName}
                </p>
              </div>

              <StampBadge
                text={activeRegion.stampText}
                color={adaptedAccent}
                size="md"
              />
            </div>

            {/* Seat & Old Names */}
            <div className="mt-3.5 rounded-lg border border-line/80 bg-surface-subtle/75 px-3.5 py-2.5 text-xs">
              <div className="flex items-start gap-2 text-fg">
                <Landmark className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${eraAccentText}`} aria-hidden="true" />
                <div>
                  <span className="font-semibold">治所／核心據點：</span>
                  <span className="text-fg-muted">{activeRegion.seat}</span>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-fg-muted">舊地名：</span>
                {activeRegion.oldNames.map((old) => (
                  <span
                    key={old}
                    className="rounded border border-line bg-surface px-2 py-0.5 text-[11px] text-fg"
                  >
                    {old}
                  </span>
                ))}
              </div>
            </div>

            {/* Tagline & Overview */}
            <blockquote
              className="mt-4 border-l-2 pl-3.5 font-serif-editorial text-[15px] leading-relaxed font-medium text-fg"
              style={{ borderColor: adaptedAccent }}
            >
              {activeRegion.tagline}
            </blockquote>

            <p className="mt-3 text-sm leading-[1.75] text-fg-muted">
              {activeRegion.overview}
            </p>

            {/* Key Historical Notes */}
            <ul className="mt-3 space-y-1.5 border-l border-line pl-3 text-xs text-fg-muted">
              {activeRegion.keyEvents.map((ev) => (
                <li key={ev} className="leading-relaxed">
                  {ev}
                </li>
              ))}
            </ul>

            {/* Era Representative Commodities */}
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2.5 flex items-center gap-1.5">
                <Sparkles className={`h-4 w-4 ${eraAccentText}`} aria-hidden="true" />
                <h3 className="font-serif-editorial text-sm font-bold text-fg">
                  當代代表物產與產業
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {activeRegion.eraProducts.map((prod) => (
                  <div
                    key={prod.name}
                    className="rounded-lg border border-line bg-surface-subtle/70 p-3"
                  >
                    <div className="font-serif-editorial text-xs font-bold text-fg">
                      {prod.name}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-fg-muted">
                      {prod.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Indigenous Perspective & Archival Images (Active Region) */}
            {regionNote && (
              <div className="mt-5 rounded-xl border border-austronesian/30 bg-surface-subtle/85 p-4">
                <div className="flex items-center gap-1.5">
                  <Feather className="h-3.5 w-3.5 text-austronesian" aria-hidden="true" />
                  <h3 className="font-serif-editorial text-sm font-bold text-fg">
                    原住民族歷史視角與圖文考據
                  </h3>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {regionNote.peoples.map((p) => (
                    <span
                      key={p}
                      className="rounded border border-austronesian/25 bg-surface px-2 py-0.5 text-[11px] font-medium text-austronesian"
                    >
                      {p}
                    </span>
                  ))}
                </div>

                <p className="mt-2.5 text-xs leading-[1.75] text-fg-muted">
                  {regionNote.summary}
                </p>

                <div className="mt-2.5 rounded-lg border border-line bg-surface px-3 py-2 text-[11px] text-fg">
                  <span className="font-semibold text-primary">原鄉風土脈絡：</span>
                  <span className="text-fg-muted">{regionNote.terroirHighlight}</span>
                </div>

                {featuredImages.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {featuredImages.map((img) => {
                      const isHighlighted = img.id === highlightedImageId;
                      return (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => onOpenLightbox(img.id, relatedImages)}
                          onMouseEnter={() => {
                            preloadArchiveImage(img);
                            onPrefetchLightbox?.();
                          }}
                          onFocus={() => {
                            preloadArchiveImage(img);
                            onPrefetchLightbox?.();
                          }}
                          className={`group flex w-full cursor-pointer items-center gap-3 rounded-lg border p-2 text-left transition-colors ${
                            isHighlighted
                              ? 'border-austronesian bg-surface ring-1 ring-austronesian/30'
                              : 'border-line bg-surface hover:border-primary'
                          }`}
                        >
                          <img
                            src={getArchiveImageThumbSrc(img)}
                            alt={img.title}
                            width={img.thumbWidth}
                            height={img.thumbHeight}
                            loading="lazy"
                            decoding="async"
                            className="h-16 w-20 shrink-0 rounded-lg border border-line object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1 text-[10px]">
                              <span className="font-display-en tabular-nums font-semibold text-austronesian">
                                {img.year}
                              </span>
                              <span className="inline-flex items-center gap-0.5 text-primary transition-colors group-hover:text-austronesian">
                                <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                                <span>放大考據</span>
                              </span>
                            </div>
                            <div className="mt-0.5 font-serif-editorial text-xs font-bold text-fg line-clamp-1">
                              {img.title}
                            </div>
                            <p className="mt-0.5 text-[11px] text-fg-muted line-clamp-2">
                              {img.shortCaption}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Modern County Time-Travel Links */}
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-xs font-semibold tracking-[0.08em] text-primary">
                  對應現代縣市（點選穿越看今日特產）
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeRegion.countyIds.map((cId) => {
                  const modernCounty = TAIWAN_COUNTIES.find((c) => c.id === cId);
                  if (!modernCounty) return null;
                  return (
                    <button
                      key={cId}
                      type="button"
                      onClick={() => onJumpToModernCounty(cId)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-primary/35 bg-surface px-3 py-1 text-xs font-medium text-primary transition-all duration-150 hover:bg-primary hover:text-on-primary"
                    >
                      <span>{modernCounty.displayName}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </m.div>
        ) : (
          <m.div
            key={`era-overview-${era.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col"
          >
            {/* Era Overview Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3.5">
              <span className={`font-display-en text-xs font-semibold tracking-[0.18em] uppercase ${eraAccentText}`}>
                HISTORICAL ERA ARCHIVE
              </span>
              <span className="tabular-nums rounded border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">
                {era.years}
              </span>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium tracking-[0.08em] text-primary">
                {era.systemTitle}
              </span>
              <h2 className="mt-1 font-serif-editorial text-2xl font-bold tracking-[0.04em] text-fg sm:text-[1.9rem]">
                {era.label}
              </h2>
              <p className={`mt-1.5 font-serif-editorial text-sm font-medium ${eraAccentText}`}>
                {era.subtitle}
              </p>
              <p className="mt-3 text-sm leading-[1.78] text-fg-muted">
                {era.overview}
              </p>
            </div>

            {/* Key Milestones */}
            <div className="mt-5 border-t border-line pt-4">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-fg uppercase">
                時期關鍵年表
              </h3>
              <ol className="mt-3 space-y-2.5 border-l-2 border-line pl-3.5">
                {era.milestones.map((m) => (
                  <li key={m.year + m.title} className="relative">
                    <span
                      className={`absolute -left-[21px] top-1.5 h-2 w-2 rounded-full ${eraAccentDotBg}`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className={`font-display-en tabular-nums text-xs font-bold ${eraAccentText}`}>
                        {m.year}
                      </span>
                      <span className="font-serif-editorial text-xs font-bold text-fg">
                        {m.title}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-fg-muted">
                      {m.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Indigenous Perspective & Archival Images (Era Overview) */}
            <div className="mt-5 rounded-xl border border-austronesian/30 bg-surface-subtle/85 p-4">
              <div className="flex items-center gap-1.5">
                <Feather className="h-3.5 w-3.5 text-austronesian" aria-hidden="true" />
                <h3 className="font-serif-editorial text-sm font-bold text-fg">
                  原住民族歷史視角與圖文考據
                </h3>
              </div>
              <p className="mt-1.5 font-serif-editorial text-xs font-bold text-austronesian">
                {eraPerspective.headline}
              </p>
              <p className="mt-1.5 text-xs leading-[1.75] text-fg-muted">
                {eraPerspective.summary}
              </p>
              <ul className="mt-2.5 space-y-1 border-l border-austronesian/35 pl-2.5 text-[11px] text-fg-muted">
                {eraPerspective.keyShifts.map((shift) => (
                  <li key={shift} className="leading-relaxed">
                    {shift}
                  </li>
                ))}
              </ul>

              {featuredImages.length > 0 && (
                <div className="mt-3 space-y-2">
                  {featuredImages.map((img) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => onOpenLightbox(img.id, relatedImages)}
                      onMouseEnter={() => {
                        preloadArchiveImage(img);
                        onPrefetchLightbox?.();
                      }}
                      onFocus={() => {
                        preloadArchiveImage(img);
                        onPrefetchLightbox?.();
                      }}
                      className="group flex w-full cursor-pointer items-center gap-3 rounded-lg border border-line bg-surface p-2 text-left transition-colors hover:border-primary"
                    >
                      <img
                        src={getArchiveImageThumbSrc(img)}
                        alt={img.title}
                        width={img.thumbWidth}
                        height={img.thumbHeight}
                        loading="lazy"
                        decoding="async"
                        className="h-16 w-20 shrink-0 rounded-lg border border-line object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1 text-[10px]">
                          <span className="font-display-en tabular-nums font-semibold text-austronesian">
                            {img.year}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-primary transition-colors group-hover:text-austronesian">
                            <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>放大考據</span>
                          </span>
                        </div>
                        <div className="mt-0.5 font-serif-editorial text-xs font-bold text-fg line-clamp-1">
                          {img.title}
                        </div>
                        <p className="mt-0.5 text-[11px] text-fg-muted line-clamp-2">
                          {img.shortCaption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Traceable Historical Maps */}
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2.5 flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                <h3 className="font-serif-editorial text-sm font-bold text-fg">
                  可追溯真實古地圖與文獻檔案
                </h3>
              </div>
              <div className="space-y-2.5">
                {era.traceableMaps.map((mapDoc) => (
                  <div
                    key={mapDoc.title}
                    className="rounded-lg border border-line bg-surface-subtle/75 p-3.5"
                  >
                    <div className="font-serif-editorial text-xs font-bold leading-snug text-fg">
                      {mapDoc.title}
                    </div>
                    <div className="mt-1 tabular-nums text-[11px] text-fg-muted">
                      <span>{mapDoc.year}</span>
                      <span className="mx-1.5 text-line">|</span>
                      <span>{mapDoc.archive}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                      {mapDoc.significance}
                    </p>
                    <a
                      href={mapDoc.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors ${eraHoverText}`}
                    >
                      <span>前往查閱：{mapDoc.referenceLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Select Regions */}
            <div className="mt-5 border-t border-line pt-4">
              <h3 className="tabular-nums text-xs font-semibold tracking-[0.12em] text-fg-muted uppercase">
                本時期轄區快速探索（{era.regions.length} 區）
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {era.regions.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    onMouseEnter={() => onHoverRegion(reg.id)}
                    onMouseLeave={() => onHoverRegion(null)}
                    onClick={() => onSelectRegion(reg.id)}
                    className={`cursor-pointer rounded-lg border border-line bg-surface-subtle px-2.5 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-surface ${eraHoverBorder}`}
                  >
                    {reg.name}
                  </button>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </aside>
  );
});
