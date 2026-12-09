import { memo } from 'react';
import { Compass, Search, X } from 'lucide-react';
import { TIMELINE_META_MAP, type TimelineEraId } from '../data/historicalMeta';
import { REGION_TABS, type RegionId } from '../data/taiwanCounties';
import { ThemeSwitcher } from './ThemeSwitcher';

interface EditorialHeaderProps {
  selectedEra: TimelineEraId;
  onSelectEra: (era: TimelineEraId) => void;
  selectedRegion: 'all' | RegionId;
  onSelectRegion: (region: 'all' | RegionId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  matchedCount: number;
  totalCount: number;
}

export const EditorialHeader = memo(function EditorialHeader({
  selectedEra,
  onSelectEra,
  selectedRegion,
  onSelectRegion,
  searchQuery,
  onSearchChange,
  matchedCount,
  totalCount,
}: EditorialHeaderProps) {
  const isModern = selectedEra === 'modern';
  const isAustronesian = selectedEra === 'austronesian';
  const currentEra = !isModern ? TIMELINE_META_MAP[selectedEra] : null;
  const isFiltered = selectedRegion !== 'all' || searchQuery.trim().length > 0;
  const accentTextClass = isModern
    ? 'text-accent'
    : isAustronesian
      ? 'text-austronesian'
      : 'text-heritage';

  return (
    <header className="border-b border-line bg-surface/85 backdrop-blur-sm">
      <div className="mx-auto max-w-[1380px] px-4 pt-5 pb-5 sm:px-8 lg:px-10">
        {/* Top Masthead Metadata + Theme Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 pb-3 text-[11px] tracking-[0.18em] text-fg-muted uppercase">
          <div className="flex items-center gap-2 font-display-en text-xs font-semibold tracking-[0.22em]">
            <Compass className={`h-3.5 w-3.5 ${accentTextClass}`} aria-hidden="true" />
            <span>VOL. 01 · FORMOSA TERROIR &amp; HISTORICAL ATLAS</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium tracking-[0.1em] normal-case">
            <span className="hidden text-fg-muted md:inline">台灣歷史疆域 × 二十二縣市風土特產誌</span>
            <span className="hidden text-line md:inline">|</span>
            <span className="hidden tabular-nums text-primary xl:inline">
              7 大歷史時期 · 原住民族跨時代圖文典藏 · {totalCount} 縣市風物
            </span>
            <ThemeSwitcher />
          </div>
        </div>

        {/* Title & Subtitle Row */}
        <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-baseline gap-3">
              <h1 className="font-serif-editorial text-3xl font-bold tracking-[0.06em] text-fg sm:text-4xl lg:text-[2.65rem]">
                島嶼風土誌
              </h1>
              <span className={`font-display-en tabular-nums text-lg italic sm:text-xl ${accentTextClass}`}>
                {isModern ? 'Taiwan Local Specialties' : `${currentEra?.years} · Historical Maps`}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted sm:text-[15px]">
              {isModern
                ? '游標輕移至島嶼各縣市，看行政區輪廓上浮綻放，細讀山海地形、風土標語與在地世代傳承的代表特產；或切換時光軸回溯南島源流、明清與日治歷史輿圖。'
                : `${currentEra?.label}（${currentEra?.years}）：${currentEra?.subtitle}。滑鼠移過地圖轄區可上浮放大並查閱當代治所、物產與可追溯古地圖文獻。`}
            </p>
          </div>

          {/* Search Input (Modern) or Era Back Button (Historical) */}
          {isModern ? (
            <div className="w-full lg:w-80">
              <label htmlFor="terroir-search" className="sr-only">
                搜尋縣市、特產名稱或風味關鍵字
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-fg-muted"
                  aria-hidden="true"
                />
                <input
                  id="terroir-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="搜尋縣市、特產或族群（如：烏龍、西拉雅、泰雅、飛魚）"
                  className="w-full rounded-full border border-line bg-surface-subtle/85 py-2.5 pr-9 pl-10 text-sm text-fg placeholder:text-fg-muted/70 transition-colors duration-200 focus:border-primary focus:bg-surface"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="清除搜尋內容"
                    className="absolute right-2.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-line/50 hover:text-fg"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-line bg-surface-subtle px-3 py-1.5 text-xs text-fg-muted">
                體制：<strong className="text-fg">{currentEra?.systemTitle}</strong>
              </span>
              <button
                type="button"
                onClick={() => onSelectEra('modern')}
                className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-xs font-medium text-on-primary shadow-editorial-sm transition-colors hover:bg-primary-hover"
              >
                回到現代 22 縣市特產
              </button>
            </div>
          )}
        </div>

        {/* Region Filter Tabs + Match Status (Modern mode only) */}
        {isModern && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="台灣分區篩選" className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {REGION_TABS.map((tab) => {
                const active = selectedRegion === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectRegion(tab.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[0.06em] transition-all duration-200 sm:text-[13px] ${
                      active
                        ? 'bg-primary text-on-primary shadow-editorial-sm'
                        : 'border border-line bg-surface text-fg-muted hover:border-primary/50 hover:text-fg'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`ml-1.5 hidden font-display-en text-[10px] tracking-[0.14em] sm:inline ${
                        active ? 'text-on-primary/80' : 'text-fg-muted/70'
                      }`}
                    >
                      {tab.en}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 text-xs text-fg-muted">
              <span className="tabular-nums">
                {isFiltered ? (
                  <>
                    符合條件：<strong className="font-semibold text-accent">{matchedCount}</strong> / {totalCount} 縣市
                  </>
                ) : (
                  'Hover 上浮預覽 · Click 鎖定細看'
                )}
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
});
