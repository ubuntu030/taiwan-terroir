import { Feather, History, Map as MapIcon } from 'lucide-react';
import { TIMELINE_ITEMS, type TimelineEraId } from '../data/historicalEras';

interface EraTimelineBarProps {
  selectedEra: TimelineEraId;
  onSelectEra: (era: TimelineEraId) => void;
}

export function EraTimelineBar({ selectedEra, onSelectEra }: EraTimelineBarProps) {
  const iconAccentClass =
    selectedEra === 'modern'
      ? 'text-terracotta'
      : selectedEra === 'austronesian'
        ? 'text-austronesian'
        : 'text-archival';

  return (
    <section
      aria-label="台灣歷史地圖時光軸"
      className="border-b border-sand bg-washi/95"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-3 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-ink-muted">
            <History className={`h-3.5 w-3.5 ${iconAccentClass}`} aria-hidden="true" />
            <span className="font-serif-editorial font-bold tracking-[0.06em] text-ink">
              時光軸・疆域演變
            </span>
            <span className="hidden text-sand sm:inline">|</span>
            <span className="hidden text-[11px] sm:inline">
              點選朝代切換歷史輿圖與古地圖考據
            </span>
          </div>

          <div
            role="group"
            aria-label="歷史時期選擇"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {TIMELINE_ITEMS.map((item, idx) => {
              const isActive = selectedEra === item.id;
              const isModern = item.id === 'modern';
              const isAustronesian = item.id === 'austronesian';
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectEra(item.id)}
                  className={`group relative flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-left transition-all duration-200 ${
                    isActive
                      ? isModern
                        ? 'bg-forest text-ivory shadow-editorial-sm'
                        : isAustronesian
                          ? 'bg-austronesian text-ivory shadow-editorial-sm'
                          : 'bg-archival text-ivory shadow-editorial-sm'
                      : isAustronesian
                        ? 'border border-austronesian/35 bg-ivory text-ink hover:border-austronesian hover:bg-ivory'
                        : 'border border-sand bg-ivory text-ink hover:border-archival/60 hover:bg-ivory'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded text-[10px] font-semibold tabular-nums ${
                      isActive
                        ? 'bg-ivory/20 text-ivory'
                        : isAustronesian
                          ? 'bg-austronesian/12 text-austronesian'
                          : 'bg-washi text-ink-muted'
                    }`}
                  >
                    {isModern ? (
                      <MapIcon className="h-2.5 w-2.5" aria-hidden="true" />
                    ) : isAustronesian ? (
                      <Feather className="h-2.5 w-2.5" aria-hidden="true" />
                    ) : (
                      idx
                    )}
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-serif-editorial text-xs font-bold tracking-[0.04em]">
                      {item.shortLabel}
                    </span>
                    <span
                      className={`font-display-en tabular-nums text-[10px] tracking-[0.06em] ${
                        isActive ? 'text-ivory/85' : 'text-ink-muted'
                      }`}
                    >
                      {item.years}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
