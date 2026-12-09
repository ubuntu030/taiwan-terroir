import { useCallback, useMemo } from 'react';
import {
  HISTORICAL_ERA_MAP,
  type HistoricalEraId,
  type HistoricalRegion,
} from '../data/historicalEras';
import type { IndigenousArchiveImage } from '../data/indigenousHistory';
import { HistoricalDetailPanel } from './HistoricalDetailPanel';
import { HistoricalEraIndex } from './HistoricalEraIndex';
import { HistoricalMap } from './HistoricalMap';

export interface HistoricalEraWorkspaceProps {
  eraId: HistoricalEraId;
  hoveredRegionId: string | null;
  lockedRegionId: string | null;
  highlightedImageId: string | null;
  onHoverRegion: (regionId: string | null) => void;
  onBlurRegion: (regionId: string) => void;
  onToggleLockRegion: (regionId: string) => void;
  onSelectRegion: (regionId: string) => void;
  onClearLock: () => void;
  onHighlightImage: (imageId: string | null) => void;
  onJumpToModernCounty: (countyId: string) => void;
  onOpenLightbox: (imageId: string, contextImages?: IndigenousArchiveImage[]) => void;
  onPrefetchLightbox?: () => void;
}

export function HistoricalEraWorkspace({
  eraId,
  hoveredRegionId,
  lockedRegionId,
  highlightedImageId,
  onHoverRegion,
  onBlurRegion,
  onToggleLockRegion,
  onSelectRegion,
  onClearLock,
  onHighlightImage,
  onJumpToModernCounty,
  onOpenLightbox,
  onPrefetchLightbox,
}: HistoricalEraWorkspaceProps) {
  const era = HISTORICAL_ERA_MAP[eraId];
  const activeRegionId = hoveredRegionId ?? lockedRegionId;

  const activeRegion: HistoricalRegion | null = useMemo(() => {
    if (!era || !activeRegionId) return null;
    return era.regions.find((r) => r.id === activeRegionId) ?? null;
  }, [era, activeRegionId]);

  const handleStepRegion = useCallback(
    (direction: 'prev' | 'next') => {
      if (!era) return;
      const pool = era.regions;
      const currentId = hoveredRegionId ?? lockedRegionId;
      const idx = pool.findIndex((r) => r.id === currentId);
      const nextIdx =
        idx === -1
          ? 0
          : direction === 'next'
            ? (idx + 1) % pool.length
            : (idx - 1 + pool.length) % pool.length;
      onSelectRegion(pool[nextIdx].id);
    },
    [era, hoveredRegionId, lockedRegionId, onSelectRegion]
  );

  if (!era) return null;

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <HistoricalMap
            era={era}
            hoveredRegionId={hoveredRegionId}
            lockedRegionId={lockedRegionId}
            onHoverRegion={onHoverRegion}
            onBlurRegion={onBlurRegion}
            onToggleLockRegion={onToggleLockRegion}
            onSelectRegion={onSelectRegion}
            onClearLock={onClearLock}
            onHighlightImage={onHighlightImage}
          />
        </div>

        <div className="lg:sticky lg:top-6 lg:col-span-5">
          <HistoricalDetailPanel
            era={era}
            activeRegion={activeRegion}
            isLocked={Boolean(lockedRegionId && activeRegion?.id === lockedRegionId)}
            highlightedImageId={highlightedImageId}
            onUnlock={onClearLock}
            onSelectRegion={onSelectRegion}
            onHoverRegion={onHoverRegion}
            onStepRegion={handleStepRegion}
            onJumpToModernCounty={onJumpToModernCounty}
            onOpenLightbox={onOpenLightbox}
            onPrefetchLightbox={onPrefetchLightbox}
          />
        </div>
      </div>

      <HistoricalEraIndex
        era={era}
        hoveredRegionId={hoveredRegionId}
        lockedRegionId={lockedRegionId}
        onHoverRegion={onHoverRegion}
        onSelectRegion={onSelectRegion}
      />
    </>
  );
}

export default HistoricalEraWorkspace;
