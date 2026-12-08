import { AnimatePresence, motion } from 'framer-motion';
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
import type { HistoricalEraProfile, HistoricalRegion } from '../data/historicalEras';
import {
  ERA_INDIGENOUS_PERSPECTIVES,
  getArchiveImageSrc,
  getEraIndigenousImages,
  type IndigenousArchiveImage,
} from '../data/indigenousHistory';
import { TAIWAN_COUNTIES } from '../data/taiwanCounties';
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
}

export function HistoricalDetailPanel({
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
}: HistoricalDetailPanelProps) {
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
  const eraAccentText = isAustronesian ? 'text-austronesian' : 'text-archival';
  const eraAccentBorder = isAustronesian ? 'border-austronesian/30' : 'border-archival/30';
  const eraAccentBg = isAustronesian ? 'bg-austronesian/10' : 'bg-archival/10';
  const eraAccentDotBg = isAustronesian ? 'bg-austronesian' : 'bg-archival';
  const eraHoverBorder = isAustronesian ? 'hover:border-austronesian' : 'hover:border-archival';
  const eraHoverText = isAustronesian ? 'hover:text-austronesian' : 'hover:text-archival';

  return (
    <aside
      aria-label={`${era.label}歷史詳情與古地圖考據`}
      className="flex flex-col rounded-xl border border-sand bg-ivory p-5 shadow-editorial-md sm:p-7"
    >
      <AnimatePresence mode="wait">
        {activeRegion ? (
          <motion.div
            key={activeRegion.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex flex-col"
          >
            {/* Status & Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand/80 pb-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {isLocked ? (
                  <button
                    type="button"
                    onClick={onUnlock}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-forest/30 bg-forest/10 px-2.5 py-1 text-xs font-medium text-forest transition-colors hover:bg-forest/15"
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
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-sand bg-washi px-2.5 py-1 text-xs text-ink-muted transition-colors hover:border-forest hover:text-ink"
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
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-sand bg-washi text-ink transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onStepRegion('next')}
                  aria-label="下一個歷史轄區"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-sand bg-washi text-ink transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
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
                    style={{ backgroundColor: activeRegion.accentColor }}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums text-xs font-medium tracking-[0.1em] text-ink-muted">
                    {era.label}（{era.years}）
                  </span>
                </div>
                <h2 className="mt-1.5 font-serif-editorial text-2xl font-bold tracking-[0.04em] text-ink sm:text-[1.85rem]">
                  {activeRegion.name}
                </h2>
                <p className="font-display-en text-sm italic tracking-[0.05em] text-ink-muted">
                  {activeRegion.englishName}
                </p>
              </div>

              <StampBadge
                text={activeRegion.stampText}
                color={activeRegion.accentColor}
                size="md"
              />
            </div>

            {/* Seat & Old Names */}
            <div className="mt-3.5 rounded-lg border border-sand/80 bg-washi/75 px-3.5 py-2.5 text-xs">
              <div className="flex items-start gap-2 text-ink">
                <Landmark className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${eraAccentText}`} aria-hidden="true" />
                <div>
                  <span className="font-semibold">治所／核心據點：</span>
                  <span className="text-ink-muted">{activeRegion.seat}</span>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium text-ink-muted">舊地名：</span>
                {activeRegion.oldNames.map((old) => (
                  <span
                    key={old}
                    className="rounded border border-sand bg-ivory px-2 py-0.5 text-[11px] text-ink"
                  >
                    {old}
                  </span>
                ))}
              </div>
            </div>

            {/* Tagline & Overview */}
            <blockquote
              className="mt-4 border-l-2 pl-3.5 font-serif-editorial text-[15px] leading-relaxed font-medium text-ink"
              style={{ borderColor: activeRegion.accentColor }}
            >
              {activeRegion.tagline}
            </blockquote>

            <p className="mt-3 text-sm leading-[1.75] text-ink-muted">
              {activeRegion.overview}
            </p>

            {/* Key Historical Notes */}
            <ul className="mt-3 space-y-1.5 border-l border-sand pl-3 text-xs text-ink-muted">
              {activeRegion.keyEvents.map((ev) => (
                <li key={ev} className="leading-relaxed">
                  {ev}
                </li>
              ))}
            </ul>

            {/* Era Representative Commodities */}
            <div className="mt-5 border-t border-sand pt-4">
              <div className="mb-2.5 flex items-center gap-1.5">
                <Sparkles className={`h-4 w-4 ${eraAccentText}`} aria-hidden="true" />
                <h3 className="font-serif-editorial text-sm font-bold text-ink">
                  當代代表物產與產業
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {activeRegion.eraProducts.map((prod) => (
                  <div
                    key={prod.name}
                    className="rounded-lg border border-sand bg-washi/70 p-3"
                  >
                    <div className="font-serif-editorial text-xs font-bold text-ink">
                      {prod.name}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                      {prod.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Indigenous Perspective & Archival Images (Active Region) */}
            {regionNote && (
              <div className="mt-5 rounded-xl border border-austronesian/30 bg-washi/85 p-4">
                <div className="flex items-center gap-1.5">
                  <Feather className="h-3.5 w-3.5 text-austronesian" aria-hidden="true" />
                  <h3 className="font-serif-editorial text-sm font-bold text-ink">
                    原住民族歷史視角與圖文考據
                  </h3>
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {regionNote.peoples.map((p) => (
                    <span
                      key={p}
                      className="rounded border border-austronesian/25 bg-ivory px-2 py-0.5 text-[11px] font-medium text-austronesian"
                    >
                      {p}
                    </span>
                  ))}
                </div>

                <p className="mt-2.5 text-xs leading-[1.75] text-ink-muted">
                  {regionNote.summary}
                </p>

                <div className="mt-2.5 rounded-lg border border-sand bg-ivory px-3 py-2 text-[11px] text-ink">
                  <span className="font-semibold text-forest">原鄉風土脈絡：</span>
                  <span className="text-ink-muted">{regionNote.terroirHighlight}</span>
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
                          className={`group flex w-full cursor-pointer items-center gap-3 rounded-lg border p-2 text-left transition-colors ${
                            isHighlighted
                              ? 'border-austronesian bg-ivory ring-1 ring-austronesian/30'
                              : 'border-sand bg-ivory hover:border-forest'
                          }`}
                        >
                          <img
                            src={getArchiveImageSrc(img)}
                            alt={img.title}
                            loading="lazy"
                            className="h-16 w-20 shrink-0 rounded-lg border border-sand object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1 text-[10px]">
                              <span className="font-display-en tabular-nums font-semibold text-austronesian">
                                {img.year}
                              </span>
                              <span className="inline-flex items-center gap-0.5 text-forest transition-colors group-hover:text-austronesian">
                                <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                                <span>放大考據</span>
                              </span>
                            </div>
                            <div className="mt-0.5 font-serif-editorial text-xs font-bold text-ink line-clamp-1">
                              {img.title}
                            </div>
                            <p className="mt-0.5 text-[11px] text-ink-muted line-clamp-2">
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
            <div className="mt-5 border-t border-sand pt-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-xs font-semibold tracking-[0.08em] text-forest">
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
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-forest/35 bg-ivory px-3 py-1 text-xs font-medium text-forest transition-all duration-150 hover:bg-forest hover:text-ivory"
                    >
                      <span>{modernCounty.displayName}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`era-overview-${era.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col"
          >
            {/* Era Overview Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand/80 pb-3.5">
              <span className={`font-display-en text-xs font-semibold tracking-[0.18em] uppercase ${eraAccentText}`}>
                HISTORICAL ERA ARCHIVE
              </span>
              <span className="tabular-nums rounded border border-sand bg-washi px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                {era.years}
              </span>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium tracking-[0.08em] text-forest">
                {era.systemTitle}
              </span>
              <h2 className="mt-1 font-serif-editorial text-2xl font-bold tracking-[0.04em] text-ink sm:text-[1.9rem]">
                {era.label}
              </h2>
              <p className={`mt-1.5 font-serif-editorial text-sm font-medium ${eraAccentText}`}>
                {era.subtitle}
              </p>
              <p className="mt-3 text-sm leading-[1.78] text-ink-muted">
                {era.overview}
              </p>
            </div>

            {/* Key Milestones */}
            <div className="mt-5 border-t border-sand pt-4">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-ink uppercase">
                時期關鍵年表
              </h3>
              <ol className="mt-3 space-y-2.5 border-l-2 border-sand pl-3.5">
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
                      <span className="font-serif-editorial text-xs font-bold text-ink">
                        {m.title}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                      {m.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Indigenous Perspective & Archival Images (Era Overview) */}
            <div className="mt-5 rounded-xl border border-austronesian/30 bg-washi/85 p-4">
              <div className="flex items-center gap-1.5">
                <Feather className="h-3.5 w-3.5 text-austronesian" aria-hidden="true" />
                <h3 className="font-serif-editorial text-sm font-bold text-ink">
                  原住民族歷史視角與圖文考據
                </h3>
              </div>
              <p className="mt-1.5 font-serif-editorial text-xs font-bold text-austronesian">
                {eraPerspective.headline}
              </p>
              <p className="mt-1.5 text-xs leading-[1.75] text-ink-muted">
                {eraPerspective.summary}
              </p>
              <ul className="mt-2.5 space-y-1 border-l border-austronesian/35 pl-2.5 text-[11px] text-ink-muted">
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
                      className="group flex w-full cursor-pointer items-center gap-3 rounded-lg border border-sand bg-ivory p-2 text-left transition-colors hover:border-forest"
                    >
                      <img
                        src={getArchiveImageSrc(img)}
                        alt={img.title}
                        loading="lazy"
                        className="h-16 w-20 shrink-0 rounded-lg border border-sand object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1 text-[10px]">
                          <span className="font-display-en tabular-nums font-semibold text-austronesian">
                            {img.year}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-forest transition-colors group-hover:text-austronesian">
                            <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>放大考據</span>
                          </span>
                        </div>
                        <div className="mt-0.5 font-serif-editorial text-xs font-bold text-ink line-clamp-1">
                          {img.title}
                        </div>
                        <p className="mt-0.5 text-[11px] text-ink-muted line-clamp-2">
                          {img.shortCaption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Traceable Historical Maps */}
            <div className="mt-5 border-t border-sand pt-4">
              <div className="mb-2.5 flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-forest" aria-hidden="true" />
                <h3 className="font-serif-editorial text-sm font-bold text-ink">
                  可追溯真實古地圖與文獻檔案
                </h3>
              </div>
              <div className="space-y-2.5">
                {era.traceableMaps.map((mapDoc) => (
                  <div
                    key={mapDoc.title}
                    className="rounded-lg border border-sand bg-washi/75 p-3.5"
                  >
                    <div className="font-serif-editorial text-xs font-bold leading-snug text-ink">
                      {mapDoc.title}
                    </div>
                    <div className="mt-1 tabular-nums text-[11px] text-ink-muted">
                      <span>{mapDoc.year}</span>
                      <span className="mx-1.5 text-sand">|</span>
                      <span>{mapDoc.archive}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {mapDoc.significance}
                    </p>
                    <a
                      href={mapDoc.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-forest underline decoration-forest/40 underline-offset-2 transition-colors ${eraHoverText}`}
                    >
                      <span>前往查閱：{mapDoc.referenceLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Select Regions */}
            <div className="mt-5 border-t border-sand pt-4">
              <h3 className="tabular-nums text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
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
                    className={`cursor-pointer rounded-lg border border-sand bg-washi px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ivory ${eraHoverBorder}`}
                  >
                    {reg.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
