import {
  Suspense,
  lazy,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import type { HistoricalEraId, TimelineEraId } from './data/historicalMeta';
import {
  TAIWAN_COUNTIES,
  normalizeTwText,
  type CountyProfile,
  type RegionId,
} from './data/taiwanCounties';
import {
  ARCHIVE_IMAGE_MAP,
  COUNTY_INDIGENOUS_PROFILES,
  INDIGENOUS_ARCHIVE_IMAGES,
  type IndigenousArchiveImage,
} from './data/indigenousHistory';
import { EditorialHeader } from './components/EditorialHeader';
import { EraTimelineBar } from './components/EraTimelineBar';
import { TaiwanMap } from './components/TaiwanMap';
import { CountyDetailPanel } from './components/CountyDetailPanel';
import { CountyDirectory } from './components/CountyDirectory';
import { IndigenousArchiveGallery } from './components/IndigenousArchiveGallery';
import { ThemeProvider } from './context/ThemeContext';

const loadHistoricalWorkspace = () => import('./components/HistoricalEraWorkspace');
const loadArchivalLightbox = () => import('./components/ArchivalLightboxModal');

const HistoricalEraWorkspace = lazy(loadHistoricalWorkspace);
const ArchivalLightboxModal = lazy(loadArchivalLightbox);

let historicalPrefetched = false;
function prefetchHistoricalWorkspace() {
  if (historicalPrefetched) return;
  historicalPrefetched = true;
  void loadHistoricalWorkspace();
}

let lightboxPrefetched = false;
function prefetchLightboxModal() {
  if (lightboxPrefetched) return;
  lightboxPrefetched = true;
  void loadArchivalLightbox();
}

const COUNTY_SEARCH_HAYSTACK: Record<string, string> = Object.fromEntries(
  TAIWAN_COUNTIES.map((county) => {
    const indigenous = COUNTY_INDIGENOUS_PROFILES[county.id];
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
        ...(indigenous
          ? [
              ...indigenous.peoples,
              indigenous.heritageHeadline,
              indigenous.culturalMemory,
              ...indigenous.terroirItems.flatMap((t) => [t.name, t.note]),
            ]
          : []),
      ].join(' ')
    );
    return [county.id, haystack];
  })
);

export function App() {
  const [selectedEra, setSelectedEra] = useState<TimelineEraId>('modern');

  // Modern 22-county state
  const [selectedRegion, setSelectedRegion] = useState<'all' | RegionId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [hoveredCountyId, setHoveredCountyId] = useState<string | null>(null);
  const [lockedCountyId, setLockedCountyId] = useState<string | null>(null);

  // Historical era state
  const [hoveredHistoricalRegionId, setHoveredHistoricalRegionId] = useState<string | null>(null);
  const [lockedHistoricalRegionId, setLockedHistoricalRegionId] = useState<string | null>(null);
  const [highlightedImageId, setHighlightedImageId] = useState<string | null>(null);

  // Archival image lightbox state
  const [lightboxState, setLightboxState] = useState<{
    imageId: string;
    pool: IndigenousArchiveImage[];
  } | null>(null);

  const isModern = selectedEra === 'modern';
  const hasActiveFilter = selectedRegion !== 'all' || searchQuery.trim().length > 0;

  const matchingCounties = useMemo(() => {
    const q = normalizeTwText(deferredSearchQuery);
    return TAIWAN_COUNTIES.filter((county) => {
      if (selectedRegion !== 'all' && county.region !== selectedRegion) {
        return false;
      }
      if (!q) return true;
      return COUNTY_SEARCH_HAYSTACK[county.id]?.includes(q) ?? false;
    });
  }, [selectedRegion, deferredSearchQuery]);

  const matchingCountyIds = useMemo(
    () => new Set(matchingCounties.map((c) => c.id)),
    [matchingCounties]
  );

  // Modern active county
  const activeCountyId = hoveredCountyId ?? lockedCountyId;
  const activeCounty: CountyProfile | null = useMemo(
    () => TAIWAN_COUNTIES.find((c) => c.id === activeCountyId) ?? null,
    [activeCountyId]
  );

  const handleSelectEra = useCallback((era: TimelineEraId) => {
    setSelectedEra(era);
    setHoveredCountyId(null);
    setHoveredHistoricalRegionId(null);
    setLockedHistoricalRegionId(null);
    setHighlightedImageId(null);
  }, []);

  const handleBlurCounty = useCallback((countyId: string) => {
    setHoveredCountyId((prev) => (prev === countyId ? null : prev));
  }, []);

  const handleToggleLockCounty = useCallback((countyId: string) => {
    setLockedCountyId((prev) => (prev === countyId ? null : countyId));
  }, []);

  const handleSelectAndLockCounty = useCallback((countyId: string) => {
    setLockedCountyId(countyId);
  }, []);

  const handleClearCountyLock = useCallback(() => {
    setLockedCountyId(null);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedRegion('all');
  }, []);

  const handleBlurHistoricalRegion = useCallback((regionId: string) => {
    setHoveredHistoricalRegionId((prev) => (prev === regionId ? null : prev));
  }, []);

  const handleToggleLockHistoricalRegion = useCallback((regionId: string) => {
    setHighlightedImageId(null);
    setLockedHistoricalRegionId((prev) => (prev === regionId ? null : regionId));
  }, []);

  const handleSelectAndLockHistoricalRegion = useCallback((regionId: string) => {
    setLockedHistoricalRegionId(regionId);
  }, []);

  const handleClearHistoricalLock = useCallback(() => {
    setLockedHistoricalRegionId(null);
    setHighlightedImageId(null);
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

  // Bidirectional Time-Travel Handlers
  const handleJumpToModernCounty = useCallback((countyId: string) => {
    setSelectedEra('modern');
    setSelectedRegion('all');
    setSearchQuery('');
    setHoveredHistoricalRegionId(null);
    setLockedHistoricalRegionId(null);
    setHoveredCountyId(null);
    setLockedCountyId(countyId);
  }, []);

  const handleJumpToHistoricalEra = useCallback(
    (eraId: HistoricalEraId, regionId: string) => {
      setSelectedEra(eraId);
      setHoveredCountyId(null);
      setHoveredHistoricalRegionId(null);
      setLockedHistoricalRegionId(regionId);
      setHighlightedImageId(null);
    },
    []
  );

  const handleOpenLightbox = useCallback(
    (imageId: string, contextImages?: IndigenousArchiveImage[]) => {
      setLightboxState({
        imageId,
        pool:
          contextImages && contextImages.length > 0
            ? contextImages
            : INDIGENOUS_ARCHIVE_IMAGES,
      });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handleSelectLightboxImage = useCallback((imageId: string) => {
    setLightboxState((prev) => (prev ? { ...prev, imageId } : null));
  }, []);

  const handleLocateFromLightbox = useCallback(
    (eraId: HistoricalEraId, regionId: string) => {
      handleJumpToHistoricalEra(eraId, regionId);
      if (lightboxState?.imageId) {
        setHighlightedImageId(lightboxState.imageId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [handleJumpToHistoricalEra, lightboxState?.imageId]
  );

  // Escape unlocks pinned county or historical region (only when Lightbox is closed)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxState) return;
        if (isModern && lockedCountyId) setLockedCountyId(null);
        if (!isModern && lockedHistoricalRegionId) {
          setLockedHistoricalRegionId(null);
          setHighlightedImageId(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModern, lockedCountyId, lockedHistoricalRegionId, lightboxState]);

  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <div className="relative flex min-h-screen flex-col">
            {/* Multi-layered editorial topographic & paper grain backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
              style={{ contain: 'strict' }}
            >
              <div className="terroir-topo absolute inset-0" />
              <div className="terroir-grain absolute inset-0" />
            </div>

            <div className="relative z-10 flex min-h-screen flex-col">
              <EditorialHeader
                selectedEra={selectedEra}
                onSelectEra={handleSelectEra}
                selectedRegion={selectedRegion}
                onSelectRegion={setSelectedRegion}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                matchedCount={matchingCounties.length}
                totalCount={TAIWAN_COUNTIES.length}
              />

              <EraTimelineBar
                selectedEra={selectedEra}
                onSelectEra={handleSelectEra}
                onPrefetchHistorical={prefetchHistoricalWorkspace}
              />

              <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
                {isModern ? (
                  <>
                    {hasActiveFilter && matchingCounties.length === 0 && (
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/40 bg-surface px-4 py-3 text-sm text-fg">
                        <span>
                          找不到符合「<strong className="text-accent">{searchQuery}</strong>」的縣市或特產。
                        </span>
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="cursor-pointer rounded-lg border border-line bg-surface-subtle px-3 py-1 text-xs font-medium text-fg transition-colors hover:border-primary"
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
                          onBlurCounty={handleBlurCounty}
                          onToggleLockCounty={handleToggleLockCounty}
                          onClearLock={handleClearCountyLock}
                        />
                      </div>

                      <div className="lg:sticky lg:top-6 lg:col-span-5">
                        <CountyDetailPanel
                          activeCounty={activeCounty}
                          isLocked={Boolean(lockedCountyId && activeCounty?.id === lockedCountyId)}
                          isPreviewOverLock={Boolean(
                            lockedCountyId && hoveredCountyId && hoveredCountyId !== lockedCountyId
                          )}
                          onUnlock={handleClearCountyLock}
                          onSelectCounty={handleSelectAndLockCounty}
                          onHoverCounty={setHoveredCountyId}
                          onRandomExplore={handleRandomExplore}
                          onStepCounty={handleStepCounty}
                          onJumpToHistoricalEra={handleJumpToHistoricalEra}
                          onOpenLightbox={handleOpenLightbox}
                          onPrefetchHistorical={prefetchHistoricalWorkspace}
                          onPrefetchLightbox={prefetchLightboxModal}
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

                    <IndigenousArchiveGallery
                      selectedEra={selectedEra}
                      lockedHistoricalRegionId={lockedHistoricalRegionId}
                      lockedCountyId={lockedCountyId}
                      onOpenLightbox={handleOpenLightbox}
                      onLocateOnMap={handleJumpToHistoricalEra}
                      onPrefetchHistorical={prefetchHistoricalWorkspace}
                      onPrefetchLightbox={prefetchLightboxModal}
                    />
                  </>
                ) : (
                  <>
                    <Suspense
                      fallback={
                        <div
                          className="min-h-[640px] rounded-xl border border-line bg-surface/70"
                          aria-busy="true"
                        />
                      }
                    >
                      <HistoricalEraWorkspace
                        eraId={selectedEra}
                        hoveredRegionId={hoveredHistoricalRegionId}
                        lockedRegionId={lockedHistoricalRegionId}
                        highlightedImageId={highlightedImageId}
                        onHoverRegion={setHoveredHistoricalRegionId}
                        onBlurRegion={handleBlurHistoricalRegion}
                        onToggleLockRegion={handleToggleLockHistoricalRegion}
                        onSelectRegion={handleSelectAndLockHistoricalRegion}
                        onClearLock={handleClearHistoricalLock}
                        onHighlightImage={setHighlightedImageId}
                        onJumpToModernCounty={handleJumpToModernCounty}
                        onOpenLightbox={handleOpenLightbox}
                        onPrefetchLightbox={prefetchLightboxModal}
                      />
                    </Suspense>

                    <IndigenousArchiveGallery
                      selectedEra={selectedEra}
                      lockedHistoricalRegionId={lockedHistoricalRegionId}
                      lockedCountyId={lockedCountyId}
                      onOpenLightbox={handleOpenLightbox}
                      onLocateOnMap={handleJumpToHistoricalEra}
                      onPrefetchHistorical={prefetchHistoricalWorkspace}
                      onPrefetchLightbox={prefetchLightboxModal}
                    />
                  </>
                )}
              </main>

              {lightboxState && (
                <Suspense fallback={null}>
                  <ArchivalLightboxModal
                    image={ARCHIVE_IMAGE_MAP[lightboxState.imageId] ?? null}
                    images={lightboxState.pool}
                    onClose={handleCloseLightbox}
                    onSelectImage={handleSelectLightboxImage}
                    onLocateOnMap={handleLocateFromLightbox}
                  />
                </Suspense>
              )}

              <footer className="mt-10 border-t border-line bg-surface/75 py-6 backdrop-blur-xs">
                <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-2 px-4 text-xs text-fg-muted sm:flex-row sm:items-center sm:px-8 lg:px-10">
                  <p className="font-serif-editorial text-fg">
                    島嶼風土誌 · 南島原鄉・台灣歷史疆域與二十二縣市特產視覺圖鑑
                  </p>
                  <p>
                    行政區界線源自內政部（taiwan-atlas TopoJSON）｜古地圖與公眾領域歷史影像參考國立臺灣博物館、荷蘭國家檔案館、東京大學綜合研究博物館與 Wikimedia Commons
                  </p>
                </div>
              </footer>
            </div>
          </div>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}

export default App;
