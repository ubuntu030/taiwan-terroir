import { TAIWAN_COUNTIES, REGION_TABS, type RegionId } from '../data/taiwanCounties';

interface CountyDirectoryProps {
  selectedRegion: 'all' | RegionId;
  matchingCountyIds: Set<string>;
  hoveredCountyId: string | null;
  lockedCountyId: string | null;
  onHoverCounty: (countyId: string | null) => void;
  onSelectCounty: (countyId: string) => void;
}

const REGION_GROUPS = REGION_TABS.filter((t): t is { id: RegionId; label: string; en: string } => t.id !== 'all');

export function CountyDirectory({
  selectedRegion,
  matchingCountyIds,
  hoveredCountyId,
  lockedCountyId,
  onHoverCounty,
  onSelectCounty,
}: CountyDirectoryProps) {
  return (
    <section
      aria-label="全臺二十二縣市索引目錄"
      className="mt-8 rounded-xl border border-sand bg-ivory p-5 shadow-editorial-sm sm:p-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-sand pb-3.5">
        <div>
          <h2 className="font-serif-editorial text-xl font-bold tracking-[0.05em] text-ink">
            全臺二十二縣市索引目錄
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            點選或滑過下方任一縣市標籤，即可同步於地圖上浮聚焦並展開當地特產。
          </p>
        </div>
        <span className="font-display-en text-xs tracking-[0.18em] text-ink-muted uppercase">
          COUNTY INDEX · A–Z
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
        {REGION_GROUPS.map((group) => {
          const countiesInGroup = TAIWAN_COUNTIES.filter((c) => c.region === group.id);
          const isGroupDimmed = selectedRegion !== 'all' && selectedRegion !== group.id;

          return (
            <div
              key={group.id}
              className={`transition-opacity duration-200 ${isGroupDimmed ? 'opacity-45' : 'opacity-100'}`}
            >
              <div className="mb-2.5 flex items-baseline justify-between border-b border-sand/70 pb-1.5">
                <h3 className="font-serif-editorial text-sm font-bold text-forest">
                  {group.label}
                </h3>
                <span className="font-display-en text-[10px] tracking-[0.14em] text-ink-muted">
                  {group.en}
                </span>
              </div>

              <ul className="flex flex-wrap gap-1.5">
                {countiesInGroup.map((county) => {
                  const isActive =
                    county.id === lockedCountyId || county.id === hoveredCountyId;
                  const isMatch = matchingCountyIds.has(county.id);

                  return (
                    <li key={county.id}>
                      <button
                        type="button"
                        onMouseEnter={() => onHoverCounty(county.id)}
                        onMouseLeave={() => onHoverCounty(null)}
                        onClick={() => onSelectCounty(county.id)}
                        aria-pressed={county.id === lockedCountyId}
                        className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                          isActive
                            ? 'bg-terracotta text-ivory shadow-editorial-sm'
                            : isMatch
                              ? 'border border-sand bg-washi text-ink hover:border-forest hover:bg-ivory'
                              : 'border border-sand/60 bg-washi/40 text-ink-muted/60 hover:text-ink'
                        }`}
                      >
                        {county.displayName}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
