import { Feather, History, Map as MapIcon } from 'lucide-react';
import { TIMELINE_ITEMS, type TimelineEraId } from '../data/historicalEras';

interface EraTimelineBarProps {
  selectedEra: TimelineEraId;
  onSelectEra: (era: TimelineEraId) => void;
}

export function EraTimelineBar({ selectedEra, onSelectEra }: EraTimelineBarProps) {
  return (
    <section
      aria-label="台灣歷史地圖時光軸"
      className="border-b border-[#DDD4C4] bg-[#F7F3EB]/95"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-3 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-[#546258] shrink-0">
            <History className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
            <span className="font-serif-editorial font-bold tracking-[0.06em] text-[#1D2A23]">
              時光軸・疆域演變
            </span>
            <span className="hidden text-[#DDD4C4] sm:inline">|</span>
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
                  className={`group relative flex cursor-pointer items-center gap-2 rounded-xl px-3 py-1.5 text-left transition-all duration-200 ${
                    isActive
                      ? isModern
                        ? 'bg-[#234E3F] text-[#FCF9F3] shadow-sm'
                        : isAustronesian
                          ? 'bg-[#8B3E2F] text-[#FCF9F3] shadow-sm'
                          : 'bg-[#C85A32] text-[#FCF9F3] shadow-sm'
                      : isAustronesian
                        ? 'border border-[#8B3E2F]/35 bg-[#FCF9F3] text-[#1D2A23] hover:border-[#8B3E2F] hover:bg-[#FCF9F3]'
                        : 'border border-[#DDD4C4] bg-[#FCF9F3] text-[#1D2A23] hover:border-[#C85A32]/60 hover:bg-[#FCF9F3]'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                      isActive
                        ? 'bg-[#FCF9F3]/20 text-[#FCF9F3]'
                        : isAustronesian
                          ? 'bg-[#8B3E2F]/12 text-[#8B3E2F]'
                          : 'bg-[#F7F3EB] text-[#546258]'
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
                      className={`font-display-en text-[10px] tracking-[0.06em] ${
                        isActive ? 'text-[#FCF9F3]/85' : 'text-[#546258]'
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
