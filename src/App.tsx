import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  TAIWAN_COUNTIES,
  normalizeTwText,
  type CountyProfile,
  type RegionId,
} from './data/taiwanCounties';
import { EditorialHeader } from './components/EditorialHeader';
import { TaiwanMap } from './components/TaiwanMap';
import { CountyDetailPanel } from './components/CountyDetailPanel';
import { CountyDirectory } from './components/CountyDirectory';

export function App() {
  const [selectedRegion, setSelectedRegion] = useState<'all' | RegionId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCountyId, setHoveredCountyId] = useState<string | null>(null);
  const [lockedCountyId, setLockedCountyId] = useState<string | null>(null);

  const hasActiveFilter = selectedRegion !== 'all' || searchQuery.trim().length > 0;

  const matchingCounties = useMemo(() => {
    const q = normalizeTwText(searchQuery);
    return TAIWAN_COUNTIES.filter((county) => {
      if (selectedRegion !== 'all' && county.region !== selectedRegion) {
        return false;
      }
      if (!q) return true;

      const haystack = normalizeTwText(
        [
          county.displayName,
          county.moiName,
          county.englishName,
          county.regionLabel,
          county.tagline,
          county.overview,
          ...county.landmarks,
          ...county.specialties.flatMap((s) => [
            s.name,
            s.category,
            s.flavorNote,
            s.description,
          ]),
        ].join(' ')
      );
      return haystack.includes(q);
    });
  }, [selectedRegion, searchQuery]);

  const matchingCountyIds = useMemo(
    () => new Set(matchingCounties.map((c) => c.id)),
    [matchingCounties]
  );

  // If hovered, preview the hovered county; otherwise show the locked county.
  const activeCountyId = hoveredCountyId ?? lockedCountyId;

  const activeCounty: CountyProfile | null = useMemo(
    () => TAIWAN_COUNTIES.find((c) => c.id === activeCountyId) ?? null,
    [activeCountyId]
  );

  const handleToggleLockCounty = useCallback((countyId: string) => {
    setLockedCountyId((prev) => (prev === countyId ? null : countyId));
  }, []);

  const handleSelectAndLockCounty = useCallback((countyId: string) => {
    setLockedCountyId(countyId);
  }, []);

  const handleRandomExplore = useCallback(() => {
    const pool = matchingCounties.length > 0 ? matchingCounties : TAIWAN_COUNTIES;
    const candidates = pool.filter((c) => c.id !== lockedCountyId);
    const list = candidates.length > 0 ? candidates : pool;
    const picked = list[Math.floor(Math.random() * list.length)];
    if (picked) {
      setLockedCountyId(picked.id);
    }
  }, [matchingCounties, lockedCountyId]);

  const handleStepCounty = useCallback(
    (direction: 'prev' | 'next') => {
      const pool = matchingCounties.length > 0 ? matchingCounties : TAIWAN_COUNTIES;
      const currentId = hoveredCountyId ?? lockedCountyId;
      const idx = pool.findIndex((c) => c.id === currentId);
      const nextIdx =
        idx === -1
          ? 0
          : direction === 'next'
            ? (idx + 1) % pool.length
            : (idx - 1 + pool.length) % pool.length;
      setLockedCountyId(pool[nextIdx].id);
    },
    [matchingCounties, hoveredCountyId, lockedCountyId]
  );

  // Escape unlocks the pinned county cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lockedCountyId) {
        setLockedCountyId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lockedCountyId]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="washi-grain min-h-screen flex flex-col">
        <EditorialHeader
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          matchedCount={matchingCounties.length}
          totalCount={TAIWAN_COUNTIES.length}
        />

        <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
          {hasActiveFilter && matchingCounties.length === 0 && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C85A32]/40 bg-[#FCF9F3] px-4 py-3 text-sm text-[#1D2A23]">
              <span>
                找不到符合「<strong className="text-[#C85A32]">{searchQuery}</strong>」的縣市或特產。
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRegion('all');
                }}
                className="cursor-pointer rounded-full border border-[#DDD4C4] bg-[#F7F3EB] px-3 py-1 text-xs font-medium text-[#1D2A23] hover:border-[#234E3F]"
              >
                重設篩選條件
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <TaiwanMap
                hoveredCountyId={hoveredCountyId}
                lockedCountyId={lockedCountyId}
                matchingCountyIds={matchingCountyIds}
                hasActiveFilter={hasActiveFilter}
                onHoverCounty={setHoveredCountyId}
                onToggleLockCounty={handleToggleLockCounty}
                onClearLock={() => setLockedCountyId(null)}
              />
            </div>

            <div className="lg:sticky lg:top-6 lg:col-span-5">
              <CountyDetailPanel
                activeCounty={activeCounty}
                isLocked={Boolean(lockedCountyId && activeCounty?.id === lockedCountyId)}
                isPreviewOverLock={Boolean(
                  lockedCountyId && hoveredCountyId && hoveredCountyId !== lockedCountyId
                )}
                onUnlock={() => setLockedCountyId(null)}
                onSelectCounty={handleSelectAndLockCounty}
                onHoverCounty={setHoveredCountyId}
                onRandomExplore={handleRandomExplore}
                onStepCounty={handleStepCounty}
              />
            </div>
          </div>

          <CountyDirectory
            selectedRegion={selectedRegion}
            matchingCountyIds={matchingCountyIds}
            hoveredCountyId={hoveredCountyId}
            lockedCountyId={lockedCountyId}
            onHoverCounty={setHoveredCountyId}
            onSelectCounty={handleSelectAndLockCounty}
          />
        </main>

        <footer className="mt-10 border-t border-[#DDD4C4] bg-[#FCF9F3]/70 py-6">
          <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-2 px-4 text-xs text-[#546258] sm:flex-row sm:items-center sm:px-8 lg:px-10">
            <p className="font-serif-editorial text-[#1D2A23]">
              島嶼風土誌 · 台灣二十二縣市特色與特產視覺圖鑑
            </p>
            <p>
              地圖行政區輪廓資料源自內政部（taiwan-atlas TopoJSON）｜ React + TypeScript + Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
