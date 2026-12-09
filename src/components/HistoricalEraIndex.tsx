import { memo } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import type { HistoricalEraProfile } from '../data/historicalEras';

interface HistoricalEraIndexProps {
  era: HistoricalEraProfile;
  hoveredRegionId: string | null;
  lockedRegionId: string | null;
  onHoverRegion: (regionId: string | null) => void;
  onSelectRegion: (regionId: string) => void;
}

export const HistoricalEraIndex = memo(function HistoricalEraIndex({
  era,
  hoveredRegionId,
  lockedRegionId,
  onHoverRegion,
  onSelectRegion,
}: HistoricalEraIndexProps) {
  const isAustronesian = era.id === 'austronesian';
  const activeCardClass = isAustronesian
    ? 'bg-austronesian text-on-accent shadow-editorial-sm'
    : 'bg-heritage text-on-accent shadow-editorial-sm';
  const eraAccentTextClass = isAustronesian ? 'text-austronesian' : 'text-heritage';

  return (
    <section
      aria-label={`${era.label}轄區索引與古地圖典藏`}
      className="mt-8 rounded-xl border border-line bg-surface p-5 shadow-editorial-sm sm:p-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3.5">
        <div>
          <h2 className="font-serif-editorial text-xl font-bold tracking-[0.05em] text-fg">
            {era.label}・轄區與古地圖文獻目錄
          </h2>
          <p className="mt-0.5 text-xs text-fg-muted">
            點選轄區標籤可直接於地圖上浮定位，或透過下方館藏連結追蹤原始歷史地圖圖檔。
          </p>
        </div>
        <span className="font-display-en tabular-nums text-xs tracking-[0.16em] text-fg-muted uppercase">
          {era.years} · ARCHIVE INDEX
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Regions Grid */}
        <div className="lg:col-span-7">
          <h3 className="mb-3 tabular-nums font-serif-editorial text-sm font-bold text-primary">
            本時期行政疆域與勢力範圍（{era.regions.length} 區）
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {era.regions.map((region) => {
              const isActive = region.id === lockedRegionId || region.id === hoveredRegionId;
              return (
                <button
                  key={region.id}
                  type="button"
                  onMouseEnter={() => onHoverRegion(region.id)}
                  onMouseLeave={() => onHoverRegion(null)}
                  onClick={() => onSelectRegion(region.id)}
                  aria-pressed={region.id === lockedRegionId}
                  className={`flex cursor-pointer flex-col items-start rounded-lg p-3 text-left transition-all duration-150 ${
                    isActive
                      ? activeCardClass
                      : 'border border-line bg-surface-subtle/75 text-fg hover:border-primary hover:bg-surface'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-serif-editorial text-sm font-bold">
                      {region.name}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        isActive
                          ? 'bg-on-accent/20 text-on-accent'
                          : 'bg-surface text-fg-muted'
                      }`}
                    >
                      {region.stampText}
                    </span>
                  </div>
                  <span
                    className={`mt-1 text-[11px] line-clamp-1 ${
                      isActive ? 'text-on-accent/85' : 'text-fg-muted'
                    }`}
                  >
                    治所：{region.seat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Traceable Maps Box */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center gap-1.5">
            <BookOpen className={`h-4 w-4 ${eraAccentTextClass}`} aria-hidden="true" />
            <h3 className="font-serif-editorial text-sm font-bold text-primary">
              可追溯原始古地圖典藏來源
            </h3>
          </div>
          <div className="space-y-3">
            {era.traceableMaps.map((doc) => (
              <div
                key={doc.title}
                className="rounded-lg border border-line bg-surface-subtle/70 p-3.5"
              >
                <div className="font-serif-editorial text-xs font-bold text-fg">
                  {doc.title}
                </div>
                <div className="mt-1 text-[11px] text-fg-muted">
                  繪製者／機構：{doc.cartographer}
                </div>
                <div className="text-[11px] text-fg-muted">
                  現藏單位：{doc.archive}
                </div>
                <a
                  href={doc.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors ${
                    isAustronesian ? 'hover:text-austronesian' : 'hover:text-heritage'
                  }`}
                >
                  <span>{doc.referenceLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
