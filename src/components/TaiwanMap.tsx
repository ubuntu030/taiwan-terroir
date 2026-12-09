import { memo, useMemo } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';
import { useTheme, type ThemeId } from '../context/ThemeContext';
import { adaptAccentColor, adaptMapFill } from '../utils/themeColors';
import {
  MAP_HEIGHT,
  MAP_VIEWBOX,
  MAP_WIDTH,
  TAIWAN_INSET_BORDERS,
  TAIWAN_MAP_SHAPES,
  TROPIC_OF_CANCER_Y,
  type CountyGeoShape,
} from '../utils/taiwanMap';
import { StampBadge } from './StampBadge';

interface TaiwanMapProps {
  hoveredCountyId: string | null;
  lockedCountyId: string | null;
  matchingCountyIds: Set<string>;
  hasActiveFilter: boolean;
  onHoverCounty: (countyId: string | null) => void;
  onBlurCounty: (countyId: string) => void;
  onToggleLockCounty: (countyId: string) => void;
  onClearLock: () => void;
}

const INSET_HIT_AREAS: Record<string, { x: number; y: number; width: number; height: number; label: string; labelX: number; labelY: number }> = {
  連江縣: { x: 20, y: 20, width: 120, height: 120, label: '馬祖 · 連江', labelX: 28, labelY: 35 },
  金門縣: { x: 20, y: 160, width: 120, height: 60, label: '金門（含烏坵）', labelX: 28, labelY: 213 },
  澎湖縣: { x: 20, y: 435, width: 90, height: 130, label: '澎湖群島', labelX: 28, labelY: 451 },
};

const COMPACT_CITY_CALLOUTS: { moiName: string; shortLabel: string; dx: number; dy: number }[] = [
  { moiName: '臺北市', shortLabel: '臺北', dx: 0, dy: -2 },
  { moiName: '基隆市', shortLabel: '基隆', dx: 18, dy: -8 },
  { moiName: '新竹市', shortLabel: '竹市', dx: -16, dy: -2 },
  { moiName: '嘉義市', shortLabel: '嘉市', dx: -18, dy: 0 },
];

interface CountyPolygonItemProps {
  shape: CountyGeoShape;
  isHovered: boolean;
  isLocked: boolean;
  isMatched: boolean;
  hasActiveFilter: boolean;
  theme: ThemeId;
  onHoverCounty: (countyId: string | null) => void;
  onBlurCounty: (countyId: string) => void;
  onToggleLockCounty: (countyId: string) => void;
}

const CountyPolygonItem = memo(function CountyPolygonItem({
  shape,
  isHovered,
  isLocked,
  isMatched,
  hasActiveFilter,
  theme,
  onHoverCounty,
  onBlurCounty,
  onToggleLockCounty,
}: CountyPolygonItemProps) {
  const id = shape.profile.id;
  const [cx, cy] = shape.bboxCenter;
  const hitBox = INSET_HIT_AREAS[shape.profile.moiName];

  const adaptedAccent = adaptAccentColor(shape.profile.accentColor, theme);
  const fillColor =
    isHovered || isLocked
      ? adaptedAccent
      : hasActiveFilter && isMatched
        ? 'var(--theme-map-match-fill)'
        : adaptMapFill(shape.profile.mapFill, theme);

  const fillOpacity =
    isHovered || isLocked
      ? 0.96
      : hasActiveFilter && !isMatched
        ? 0.34
        : 1;

  const strokeColor =
    isHovered || isLocked ? 'var(--theme-map-active-stroke)' : 'var(--theme-map-stroke)';

  const strokeWidth = isHovered ? 1.55 : isLocked ? 1.35 : 0.72;
  const liftY = isHovered ? -8 : isLocked ? -4 : 0;
  const targetScale = isHovered
    ? shape.hoverScale
    : isLocked
      ? Math.min(shape.hoverScale, 1.055)
      : 1;

  return (
    <g
      transform={`translate(${cx}, ${cy})`}
      className="cursor-pointer outline-none"
      role="button"
      tabIndex={0}
      aria-label={`${shape.profile.displayName}：${shape.profile.tagline}`}
      aria-pressed={isLocked}
      onMouseEnter={() => onHoverCounty(id)}
      onFocus={() => onHoverCounty(id)}
      onBlur={() => onBlurCounty(id)}
      onClick={(e) => {
        e.stopPropagation();
        onToggleLockCounty(id);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggleLockCounty(id);
        }
      }}
    >
      <m.g
        initial={false}
        animate={{
          y: liftY,
          scale: targetScale,
        }}
        transition={{
          type: 'spring',
          stiffness: 360,
          damping: 26,
          mass: 0.75,
        }}
      >
        <g transform={`translate(${-cx}, ${-cy})`}>
          {/* Generous transparent hit area for scattered offshore islands */}
          {hitBox && (
            <rect
              x={hitBox.x}
              y={hitBox.y}
              width={hitBox.width}
              height={hitBox.height}
              fill="transparent"
            />
          )}
          <path
            d={shape.pathD}
            fill={fillColor}
            fillOpacity={fillOpacity}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            filter={
              isHovered
                ? 'url(#county-float-shadow)'
                : isLocked
                  ? 'url(#county-lock-shadow)'
                  : undefined
            }
            style={{
              transition: 'fill 200ms ease, fill-opacity 200ms ease, stroke 200ms ease',
            }}
          />
        </g>
      </m.g>
    </g>
  );
});

export const TaiwanMap = memo(function TaiwanMap({
  hoveredCountyId,
  lockedCountyId,
  matchingCountyIds,
  hasActiveFilter,
  onHoverCounty,
  onBlurCounty,
  onToggleLockCounty,
  onClearLock,
}: TaiwanMapProps) {
  const { theme } = useTheme();

  // Render order in SVG controls z-order: non-active first, locked second-to-last, hovered LAST.
  const orderedShapes = useMemo(() => {
    const base: CountyGeoShape[] = [];
    let lockedShape: CountyGeoShape | null = null;
    let hoveredShape: CountyGeoShape | null = null;

    for (const shape of TAIWAN_MAP_SHAPES) {
      const id = shape.profile.id;
      if (id === hoveredCountyId) {
        hoveredShape = shape;
      } else if (id === lockedCountyId) {
        lockedShape = shape;
      } else {
        base.push(shape);
      }
    }

    if (lockedShape) base.push(lockedShape);
    if (hoveredShape) base.push(hoveredShape);
    return base;
  }, [hoveredCountyId, lockedCountyId]);

  const hoveredShape = useMemo(
    () => TAIWAN_MAP_SHAPES.find((s) => s.profile.id === hoveredCountyId) ?? null,
    [hoveredCountyId]
  );

  // Position floating tooltip inside the SVG wrapper cleanly without covering the hovered county
  const tooltipStyle = useMemo(() => {
    if (!hoveredShape) return null;
    const [cx, cy] = hoveredShape.centroid;
    const xPct = (cx / MAP_WIDTH) * 100;
    const yPct = ((cy + 16) / MAP_HEIGHT) * 100;
    const placeRight = xPct < 52;
    const clampedTop = Math.min(Math.max(yPct, 12), 70);

    return {
      top: `${clampedTop}%`,
      left: placeRight ? `${Math.min(xPct + 11, 58)}%` : undefined,
      right: !placeRight ? `${Math.min(100 - xPct + 9, 58)}%` : undefined,
    };
  }, [hoveredShape]);

  return (
    <section
      aria-label="台灣二十二縣市互動風土地圖"
      className="relative flex flex-col justify-between rounded-xl border border-line bg-surface p-4 shadow-editorial-sm sm:p-6"
    >
      {/* Top Map Caption */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-fg-muted">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-medium tracking-[0.08em] text-fg">
            FORMOSA INTERACTIVE ATLAS
          </span>
          <span className="hidden text-line sm:inline">·</span>
          <span className="hidden sm:inline">內政部行政區界線</span>
        </div>

        <div className="flex items-center gap-2">
          {lockedCountyId && (
            <button
              type="button"
              onClick={onClearLock}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent transition-colors hover:bg-accent/20"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>已鎖定縣市 · 點此解除</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div
        className="relative mx-auto w-full max-w-[540px] py-2 select-none"
        onMouseLeave={() => onHoverCounty(null)}
      >
        <svg
          viewBox={MAP_VIEWBOX}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="台灣各縣市互動地圖，滑鼠移至縣市區域可上浮放大並檢視特產"
          onClick={(e) => {
            if (e.target === e.currentTarget && lockedCountyId) {
              onClearLock();
            }
          }}
        >
          <defs>
            {/* Warm editorial elevation shadow for hovered county */}
            <filter
              id="county-float-shadow"
              x="-12%"
              y="-10%"
              width="124%"
              height="126%"
              colorInterpolationFilters="sRGB"
            >
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="5.5"
                floodColor="var(--theme-map-shadow-float)"
                floodOpacity="0.28"
              />
            </filter>
            <filter
              id="county-lock-shadow"
              x="-12%"
              y="-10%"
              width="124%"
              height="126%"
              colorInterpolationFilters="sRGB"
            >
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="3.2"
                floodColor="var(--theme-map-shadow-lock)"
                floodOpacity="0.22"
              />
            </filter>
            {/* Subtle diagonal hatch for sea/grid background */}
            <pattern id="sea-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="var(--theme-map-grid)"
                strokeWidth="0.45"
                strokeOpacity="0.55"
              />
            </pattern>
          </defs>

          {/* Subtle Editorial Sea & Grid Backdrop */}
          <rect
            x="6"
            y="-6"
            width="453"
            height="618"
            rx="14"
            fill="var(--theme-map-sea)"
            stroke="var(--theme-line)"
            strokeWidth="0.9"
            onClick={() => {
              if (lockedCountyId) onClearLock();
            }}
          />
          <rect
            x="6"
            y="-6"
            width="453"
            height="618"
            rx="14"
            fill="url(#sea-grid)"
            className="pointer-events-none"
          />

          {/* Tropic of Cancer (23.5°N) Editorial Reference Line */}
          <g className="pointer-events-none" opacity="0.72">
            <line
              x1="16"
              y1={TROPIC_OF_CANCER_Y}
              x2="448"
              y2={TROPIC_OF_CANCER_Y}
              stroke="var(--theme-accent-decorative)"
              strokeWidth="0.85"
              strokeDasharray="4 4"
              strokeOpacity="0.6"
            />
            <text
              x="442"
              y={TROPIC_OF_CANCER_Y - 6}
              textAnchor="end"
              fill="var(--theme-accent-decorative)"
              fontSize="8.5"
              letterSpacing="0.08em"
              fontFamily="Cormorant Garamond, Noto Sans TC, serif"
            >
              23.5°N 北回歸線
            </text>
          </g>

          {/* Minimal Editorial Compass Rose (top-right) */}
          <g className="pointer-events-none" transform="translate(418, 22)" opacity="0.68">
            <circle cx="0" cy="0" r="14" fill="none" stroke="var(--theme-fg-muted)" strokeWidth="0.7" />
            <path d="M0 -18 L3 -4 L0 -7 L-3 -4 Z" fill="var(--theme-accent-decorative)" />
            <path d="M0 18 L2.5 5 L0 7 L-2.5 5 Z" fill="var(--theme-fg-muted)" opacity="0.5" />
            <line x1="-16" y1="0" x2="16" y2="0" stroke="var(--theme-fg-muted)" strokeWidth="0.6" opacity="0.5" />
            <text
              x="0"
              y="-20"
              textAnchor="middle"
              fill="var(--theme-fg)"
              fontSize="8"
              fontWeight="600"
              fontFamily="Cormorant Garamond, serif"
            >
              N
            </text>
          </g>

          {/* Offshore Island Inset Frames */}
          <g className="pointer-events-none">
            {TAIWAN_INSET_BORDERS.map((border) => {
              const info = INSET_HIT_AREAS[border.name];
              return (
                <g key={border.id}>
                  <path
                    d={border.pathD}
                    fill="var(--theme-map-inset-bg)"
                    fillOpacity="0.62"
                    stroke="var(--theme-map-inset-stroke)"
                    strokeWidth="0.9"
                    strokeDasharray={border.level === 'TOWN' ? '2 2' : '4 3'}
                  />
                  {info && (
                    <text
                      x={info.labelX}
                      y={info.labelY}
                      fill="var(--theme-fg-muted)"
                      fontSize="9"
                      fontWeight="500"
                      letterSpacing="0.06em"
                    >
                      {info.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* 22 Counties Interactive Polygons (ordered with hovered last) */}
          {orderedShapes.map((shape) => {
            const id = shape.profile.id;
            return (
              <CountyPolygonItem
                key={id}
                shape={shape}
                isHovered={id === hoveredCountyId}
                isLocked={id === lockedCountyId}
                isMatched={matchingCountyIds.has(id)}
                hasActiveFilter={hasActiveFilter}
                theme={theme}
                onHoverCounty={onHoverCounty}
                onBlurCounty={onBlurCounty}
                onToggleLockCounty={onToggleLockCounty}
              />
            );
          })}

          {/* Subtle Anchor Labels for Compact Cities when not hovered */}
          <g className="pointer-events-none">
            {COMPACT_CITY_CALLOUTS.map((city) => {
              const shape = TAIWAN_MAP_SHAPES.find((s) => s.profile.moiName === city.moiName);
              if (!shape) return null;
              const isActive =
                shape.profile.id === hoveredCountyId || shape.profile.id === lockedCountyId;
              return (
                <text
                  key={city.moiName}
                  x={shape.centroid[0] + city.dx}
                  y={shape.centroid[1] + city.dy}
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight={isActive ? '700' : '500'}
                  fill={isActive ? 'var(--theme-on-accent)' : 'var(--theme-fg)'}
                  opacity={isActive ? 1 : 0.72}
                >
                  {city.shortLabel}
                </text>
              );
            })}
          </g>
        </svg>

        {/* Floating On-Map Specialty Preview Card (Desktop Hover) */}
        <AnimatePresence>
          {hoveredShape && tooltipStyle && (
            <m.div
              key={hoveredShape.profile.id}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              style={tooltipStyle}
              className="pointer-events-none absolute z-30 hidden w-60 rounded-xl border border-line bg-surface/95 p-3.5 shadow-editorial-md backdrop-blur-md md:block"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="block text-[10px] font-medium tracking-[0.14em] text-fg-muted uppercase">
                    {hoveredShape.profile.regionLabel}
                  </span>
                  <h3 className="mt-0.5 font-serif-editorial text-lg font-bold text-fg">
                    {hoveredShape.profile.displayName}
                  </h3>
                </div>
                <StampBadge
                  text={hoveredShape.profile.stampText}
                  color={adaptAccentColor(hoveredShape.profile.accentColor, theme)}
                  size="sm"
                />
              </div>

              <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-fg-muted">
                {hoveredShape.profile.tagline}
              </p>

              <div className="mt-2.5 border-t border-line/70 pt-2">
                <div className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold tracking-[0.08em] text-primary">
                  <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
                  <span>代表特產</span>
                </div>
                <ul className="flex flex-wrap gap-1">
                  {hoveredShape.profile.specialties.map((item) => (
                    <li
                      key={item.name}
                      className="rounded border border-line bg-surface-subtle px-1.5 py-0.5 text-[11px] font-medium text-fg"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Legend Bar */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line/80 pt-3 text-[11px] text-fg-muted">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm border border-fg-muted/50"
              style={{ backgroundColor: 'var(--theme-map-legend-base)' }}
            />
            一般縣市
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm bg-accent" />
            上浮焦點 / 鎖定中
          </span>
          {hasActiveFilter && (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm border border-primary/50"
                style={{ backgroundColor: 'var(--theme-map-match-fill)' }}
              />
              篩選符合
            </span>
          )}
        </div>
        <span className="font-display-en tabular-nums tracking-[0.12em]">
          21°53′N – 26°22′N · TAIWAN
        </span>
      </div>
    </section>
  );
});
