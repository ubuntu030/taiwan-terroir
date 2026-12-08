import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Lock, ScrollText, Sparkles } from 'lucide-react';
import type { HistoricalEraProfile } from '../data/historicalEras';
import {
  INDIGENOUS_MAP_LAYERS,
  type IndigenousMapMarker,
} from '../data/indigenousHistory';
import {
  ERA_CARTOGRAPHIC_LINES,
  HISTORICAL_MAP_SHAPES,
  type HistoricalRegionShape,
} from '../utils/historicalMap';
import {
  MAP_HEIGHT,
  MAP_VIEWBOX,
  MAP_WIDTH,
  TAIWAN_INSET_BORDERS,
  TROPIC_OF_CANCER_Y,
} from '../utils/taiwanMap';
import { StampBadge } from './StampBadge';

interface HistoricalMapProps {
  era: HistoricalEraProfile;
  hoveredRegionId: string | null;
  lockedRegionId: string | null;
  onHoverRegion: (regionId: string | null) => void;
  onToggleLockRegion: (regionId: string) => void;
  onSelectRegion: (regionId: string) => void;
  onClearLock: () => void;
  onHighlightImage?: (imageId: string | null) => void;
}

const INSET_LABELS: Record<string, { label: string; x: number; y: number }> = {
  連江縣: { label: '馬祖海域', x: 28, y: 35 },
  金門縣: { label: '金門（浯洲）', x: 28, y: 213 },
  澎湖縣: { label: '澎湖群島', x: 28, y: 451 },
};

export function HistoricalMap({
  era,
  hoveredRegionId,
  lockedRegionId,
  onHoverRegion,
  onToggleLockRegion,
  onSelectRegion,
  onClearLock,
  onHighlightImage,
}: HistoricalMapProps) {
  const [showIndigenousLayer, setShowIndigenousLayer] = useState(true);
  const [hoveredMarker, setHoveredMarker] = useState<IndigenousMapMarker | null>(null);

  const shapes = HISTORICAL_MAP_SHAPES[era.id];
  const overlayLines = ERA_CARTOGRAPHIC_LINES[era.id];
  const indigenousLayer = INDIGENOUS_MAP_LAYERS[era.id];
  const hasToggleableIndigenousLayer =
    era.id !== 'austronesian' &&
    (indigenousLayer.markers.length > 0 || indigenousLayer.lines.length > 0);

  const orderedShapes = useMemo(() => {
    const base: HistoricalRegionShape[] = [];
    let lockedShape: HistoricalRegionShape | null = null;
    let hoveredShape: HistoricalRegionShape | null = null;

    for (const shape of shapes) {
      const id = shape.region.id;
      if (id === hoveredRegionId) {
        hoveredShape = shape;
      } else if (id === lockedRegionId) {
        lockedShape = shape;
      } else {
        base.push(shape);
      }
    }

    if (lockedShape) base.push(lockedShape);
    if (hoveredShape) base.push(hoveredShape);
    return base;
  }, [shapes, hoveredRegionId, lockedRegionId]);

  const hoveredShape = useMemo(
    () => shapes.find((s) => s.region.id === hoveredRegionId) ?? null,
    [shapes, hoveredRegionId]
  );

  const tooltipStyle = useMemo(() => {
    const anchor = hoveredMarker
      ? ([hoveredMarker.x, hoveredMarker.y] as [number, number])
      : hoveredShape?.centroid;
    if (!anchor) return null;
    const [cx, cy] = anchor;
    const xPct = (cx / MAP_WIDTH) * 100;
    const yPct = ((cy + 16) / MAP_HEIGHT) * 100;
    const placeRight = xPct < 50;
    const clampedTop = Math.min(Math.max(yPct, 14), 68);

    return {
      top: `${clampedTop}%`,
      left: placeRight ? `${Math.min(xPct + 12, 56)}%` : undefined,
      right: !placeRight ? `${Math.min(100 - xPct + 10, 56)}%` : undefined,
    };
  }, [hoveredMarker, hoveredShape]);

  const isAustronesian = era.id === 'austronesian';
  const eraAccentText = isAustronesian ? 'text-austronesian' : 'text-archival';

  return (
    <section
      aria-label={`${era.label}互動歷史輿圖`}
      className="relative flex flex-col justify-between rounded-xl border bg-ivory p-4 shadow-editorial-sm sm:p-6"
      style={{
        borderColor: era.palette.borderColor,
      }}
    >
      {/* Top Map Caption */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <div className="flex items-center gap-2">
          <ScrollText className={`h-3.5 w-3.5 ${eraAccentText}`} aria-hidden="true" />
          <span className="font-serif-editorial font-bold tracking-[0.06em] text-ink">
            {era.cartoucheTitle}
          </span>
          <span className="text-sand">·</span>
          <span className="font-display-en tabular-nums tracking-[0.08em]">{era.years}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasToggleableIndigenousLayer && (
            <button
              type="button"
              aria-pressed={showIndigenousLayer}
              onClick={() => setShowIndigenousLayer((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                showIndigenousLayer
                  ? 'border-austronesian/40 bg-austronesian/12 text-austronesian hover:bg-austronesian/20'
                  : 'border-sand bg-washi text-ink-muted hover:border-forest hover:text-ink'
              }`}
            >
              {showIndigenousLayer ? (
                <Eye className="h-3 w-3" aria-hidden="true" />
              ) : (
                <EyeOff className="h-3 w-3" aria-hidden="true" />
              )}
              <span>原民史蹟圖層</span>
            </button>
          )}

          {lockedRegionId && (
            <button
              type="button"
              onClick={onClearLock}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                isAustronesian
                  ? 'border-austronesian/40 bg-austronesian/10 text-austronesian hover:bg-austronesian/20'
                  : 'border-archival/40 bg-archival/10 text-archival hover:bg-archival/20'
              }`}
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>已鎖定轄區 · 解除回總覽</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Vintage SVG Canvas */}
      <div
        className="relative mx-auto w-full max-w-[540px] py-2 select-none"
        onMouseLeave={() => {
          onHoverRegion(null);
          setHoveredMarker(null);
        }}
      >
        <svg
          viewBox={MAP_VIEWBOX}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={`${era.label}歷史疆域地圖，滑鼠移至轄區可上浮放大並閱讀歷史沿革`}
          onClick={(e) => {
            if (e.target === e.currentTarget && lockedRegionId) {
              onClearLock();
            }
          }}
        >
          <defs>
            <filter id="hist-float-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="5.5" floodColor="#1D2A23" floodOpacity="0.3" />
            </filter>
            <filter id="hist-lock-shadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="4" stdDeviation="3.2" floodColor="#234E3F" floodOpacity="0.22" />
            </filter>
            <pattern id={`hist-grid-${era.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke={era.palette.gridColor}
                strokeWidth="0.5"
                strokeOpacity="0.5"
              />
            </pattern>
          </defs>

          {/* Antique Parchment Map Frame */}
          <rect
            x="6"
            y="-6"
            width="453"
            height="618"
            rx="14"
            fill={era.palette.canvasBg}
            stroke={era.palette.borderColor}
            strokeWidth="1.1"
            onClick={() => {
              if (lockedRegionId) onClearLock();
            }}
          />
          <rect
            x="6"
            y="-6"
            width="453"
            height="618"
            rx="14"
            fill={`url(#hist-grid-${era.id})`}
            className="pointer-events-none"
          />

          {/* Antique Cartouche Title Seal (Pacific blank area, clear of Lanyu & Green Island) */}
          <g className="pointer-events-none" transform="translate(366, 372)">
            <rect
              x="0"
              y="0"
              width="86"
              height="74"
              rx="4"
              fill="#FCF9F3"
              fillOpacity="0.88"
              stroke={era.palette.highlightColor}
              strokeWidth="1.1"
            />
            <rect
              x="3.5"
              y="3.5"
              width="79"
              height="67"
              rx="2"
              fill="none"
              stroke={era.palette.highlightColor}
              strokeWidth="0.45"
              strokeOpacity="0.6"
            />
            <text
              x="43"
              y="26"
              textAnchor="middle"
              fill={era.palette.highlightColor}
              fontSize="10.5"
              fontWeight="700"
              fontFamily="Noto Serif TC, serif"
              letterSpacing="0.08em"
            >
              {era.cartoucheTitle}
            </text>
            <line
              x1="14"
              y1="34"
              x2="72"
              y2="34"
              stroke={era.palette.borderColor}
              strokeWidth="0.7"
            />
            <text
              x="43"
              y="49"
              textAnchor="middle"
              fill={era.palette.inkColor}
              fontSize="8.5"
              fontFamily="Noto Sans TC, sans-serif"
            >
              {era.shortLabel}
            </text>
            <text
              x="43"
              y="62"
              textAnchor="middle"
              fill="#546258"
              fontSize="7.8"
              fontFamily="Cormorant Garamond, serif"
              letterSpacing="0.06em"
            >
              {era.years}
            </text>
          </g>

          {/* Tropic of Cancer Reference */}
          <g className="pointer-events-none" opacity="0.62">
            <line
              x1="16"
              y1={TROPIC_OF_CANCER_Y}
              x2="448"
              y2={TROPIC_OF_CANCER_Y}
              stroke="#C85A32"
              strokeWidth="0.8"
              strokeDasharray="4 4"
              strokeOpacity="0.5"
            />
            <text
              x="442"
              y={TROPIC_OF_CANCER_Y - 6}
              textAnchor="end"
              fill="#C85A32"
              fontSize="8"
              letterSpacing="0.08em"
            >
              23.5°N
            </text>
          </g>

          {/* Compass Rose */}
          <g className="pointer-events-none" transform="translate(418, 22)" opacity="0.68">
            <circle cx="0" cy="0" r="14" fill="none" stroke={era.palette.inkColor} strokeWidth="0.7" />
            <path d="M0 -18 L3 -4 L0 -7 L-3 -4 Z" fill={era.palette.highlightColor} />
            <path d="M0 18 L2.5 5 L0 7 L-2.5 5 Z" fill={era.palette.inkColor} opacity="0.45" />
            <line x1="-16" y1="0" x2="16" y2="0" stroke={era.palette.inkColor} strokeWidth="0.6" opacity="0.45" />
            <text
              x="0"
              y="-20"
              textAnchor="middle"
              fill={era.palette.inkColor}
              fontSize="8"
              fontWeight="600"
              fontFamily="Cormorant Garamond, serif"
            >
              N
            </text>
          </g>

          {/* Inset Frames */}
          <g className="pointer-events-none">
            {TAIWAN_INSET_BORDERS.map((border) => {
              const info = INSET_LABELS[border.name];
              return (
                <g key={border.id}>
                  <path
                    d={border.pathD}
                    fill="#FCF9F3"
                    fillOpacity="0.42"
                    stroke="#9F927D"
                    strokeWidth="0.85"
                    strokeDasharray="4 3"
                  />
                  {info && (
                    <text
                      x={info.x}
                      y={info.y}
                      fill="#546258"
                      fontSize="8.5"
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

          {/* Merged Historical Regions */}
          {orderedShapes.map((shape) => {
            const { region } = shape;
            const isHovered = region.id === hoveredRegionId;
            const isLocked = region.id === lockedRegionId;
            const [cx, cy] = shape.bboxCenter;

            const fillColor = isHovered || isLocked ? region.accentColor : region.fillColor;
            const strokeColor = isHovered || isLocked ? '#FCF9F3' : era.palette.inkColor;
            const strokeWidth = isHovered ? 1.65 : isLocked ? 1.45 : 0.85;
            const liftY = isHovered ? -8 : isLocked ? -4 : 0;
            const targetScale = isHovered
              ? shape.hoverScale
              : isLocked
                ? Math.min(shape.hoverScale, 1.045)
                : 1;

            return (
              <g
                key={region.id}
                transform={`translate(${cx}, ${cy})`}
                className="cursor-pointer outline-none"
                role="button"
                tabIndex={0}
                aria-label={`${region.name}（${region.seat}）：${region.tagline}`}
                aria-pressed={isLocked}
                onMouseEnter={() => onHoverRegion(region.id)}
                onFocus={() => onHoverRegion(region.id)}
                onBlur={() => {
                  if (hoveredRegionId === region.id) onHoverRegion(null);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleLockRegion(region.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleLockRegion(region.id);
                  }
                }}
              >
                <motion.g
                  initial={false}
                  animate={{ y: liftY, scale: targetScale }}
                  transition={{ type: 'spring', stiffness: 350, damping: 26, mass: 0.78 }}
                >
                  <g transform={`translate(${-cx}, ${-cy})`}>
                    {shape.insetHitAreas.map((box, idx) => (
                      <rect
                        key={idx}
                        x={box.x}
                        y={box.y}
                        width={box.width}
                        height={box.height}
                        fill="transparent"
                      />
                    ))}
                    <path
                      d={shape.pathD}
                      fill={fillColor}
                      fillOpacity={region.isOuterFujian && !isHovered && !isLocked ? 0.72 : 0.96}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      strokeDasharray={region.isOuterFujian && !isHovered && !isLocked ? '3 2' : undefined}
                      strokeLinejoin="round"
                      filter={
                        isHovered
                          ? 'url(#hist-float-shadow)'
                          : isLocked
                            ? 'url(#hist-lock-shadow)'
                            : undefined
                      }
                      style={{
                        transition: 'fill 200ms ease, fill-opacity 200ms ease, stroke 200ms ease',
                      }}
                    />
                  </g>
                </motion.g>
              </g>
            );
          })}

          {/* Lanyu (Pongso no Tao) Callout Ring in Austronesian Era */}
          {era.id === 'austronesian' && (
            <g className="pointer-events-none">
              <circle
                cx="370"
                cy="576"
                r="18"
                fill="none"
                stroke="#1E6173"
                strokeWidth="0.9"
                strokeDasharray="3 2.5"
                opacity="0.75"
              />
              <text
                x="392"
                y="579"
                fill="#1E6173"
                fontSize="8.2"
                fontWeight="700"
                fontFamily="Noto Serif TC, serif"
              >
                蘭嶼・達悟
              </text>
            </g>
          )}

          {/* Era Cartographic Lines (Sea Routes / 土牛紅線 / Railways) */}
          <g className="pointer-events-none">
            {overlayLines.map((line, i) => (
              <path
                key={i}
                d={line.d}
                fill="none"
                stroke={line.stroke}
                strokeWidth={line.strokeWidth}
                strokeDasharray={line.dashArray}
                strokeLinecap="round"
                opacity="0.82"
              />
            ))}
          </g>

          {/* Historical Fort / Capital / Port Pins */}
          <g className="pointer-events-none">
            {era.overlayPoints.map((pt) => {
              const isCapital = pt.kind === 'capital';
              const isFort = pt.kind === 'fort';
              return (
                <g key={pt.name} transform={`translate(${pt.x}, ${pt.y})`}>
                  {isCapital ? (
                    <rect
                      x="-3.5"
                      y="-3.5"
                      width="7"
                      height="7"
                      fill="#C85A32"
                      stroke="#FCF9F3"
                      strokeWidth="1.2"
                      transform="rotate(45)"
                    />
                  ) : (
                    <circle
                      cx="0"
                      cy="0"
                      r={isFort ? 3.4 : 2.8}
                      fill={isFort ? '#1D2A23' : '#234E3F'}
                      stroke="#FCF9F3"
                      strokeWidth="1"
                    />
                  )}
                  <text
                    x={pt.align === 'left' ? -7 : 6}
                    y="3"
                    textAnchor={pt.align === 'left' ? 'end' : 'start'}
                    fontSize="7.4"
                    fontWeight="600"
                    fill="#1D2A23"
                    stroke="#FCF9F3"
                    strokeWidth="2.4"
                    paintOrder="stroke"
                  >
                    {pt.name}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Toggleable Indigenous Heritage Trails & Event Markers */}
          {hasToggleableIndigenousLayer && showIndigenousLayer && (
            <g>
              {indigenousLayer.lines.map((line, i) => (
                <path
                  key={`indig-line-${i}`}
                  d={line.d}
                  fill="none"
                  stroke={line.stroke}
                  strokeWidth={line.strokeWidth}
                  strokeDasharray={line.dashArray}
                  strokeLinecap="round"
                  opacity="0.88"
                  className="pointer-events-none"
                />
              ))}

              {indigenousLayer.markers.map((marker) => {
                const isMarkerHovered = hoveredMarker?.id === marker.id;
                return (
                  <g
                    key={marker.id}
                    transform={`translate(${marker.x}, ${marker.y})`}
                    className="cursor-pointer outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={`原民歷史地標：${marker.name}（${marker.peoples}），點擊鎖定所屬轄區與考據`}
                    onMouseEnter={() => setHoveredMarker(marker)}
                    onMouseLeave={() => {
                      if (hoveredMarker?.id === marker.id) setHoveredMarker(null);
                    }}
                    onFocus={() => setHoveredMarker(marker)}
                    onBlur={() => {
                      if (hoveredMarker?.id === marker.id) setHoveredMarker(null);
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectRegion(marker.regionId);
                      onHighlightImage?.(marker.linkedImageId ?? null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectRegion(marker.regionId);
                        onHighlightImage?.(marker.linkedImageId ?? null);
                      }
                    }}
                  >
                    <circle cx="0" cy="0" r="9" fill="transparent" />
                    <circle
                      cx="0"
                      cy="0"
                      r={isMarkerHovered ? 6.2 : 5}
                      fill="none"
                      stroke="#8B3E2F"
                      strokeWidth="1.2"
                      strokeOpacity="0.6"
                    />
                    <path
                      d="M0 -4.2 L4.2 0 L0 4.2 L-4.2 0 Z"
                      fill={isMarkerHovered ? '#C85A32' : '#8B3E2F'}
                      stroke="#FCF9F3"
                      strokeWidth="1.1"
                    />
                    <text
                      x={marker.align === 'left' ? -8 : 8}
                      y="3"
                      textAnchor={marker.align === 'left' ? 'end' : 'start'}
                      fontSize="7.4"
                      fontWeight="700"
                      fill="#7D3223"
                      stroke="#FCF9F3"
                      strokeWidth="2.5"
                      paintOrder="stroke"
                    >
                      {marker.name}
                    </text>
                  </g>
                );
              })}
            </g>
          )}
        </svg>

        {/* Floating On-Map Preview Card (Marker takes priority over region when hovered) */}
        <AnimatePresence>
          {hoveredMarker && tooltipStyle ? (
            <motion.div
              key={`marker-${hoveredMarker.id}`}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              style={tooltipStyle}
              className="pointer-events-none absolute z-30 hidden w-64 rounded-xl border border-austronesian/50 bg-ivory/97 p-3.5 shadow-editorial-md backdrop-blur-md md:block"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.08em] text-austronesian">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>原民史蹟地標 · {hoveredMarker.peoples}</span>
              </div>
              <h3 className="mt-1 font-serif-editorial text-sm font-bold text-ink">
                {hoveredMarker.name}
              </h3>
              <p className="text-[10px] font-medium text-archival">{hoveredMarker.subLabel}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-ink-muted">
                {hoveredMarker.summary}
              </p>
              <div className="mt-2 border-t border-sand/70 pt-1.5 text-[10px] font-medium text-forest">
                點擊標點 → 鎖定轄區並展開原民圖文考據
              </div>
            </motion.div>
          ) : hoveredShape && tooltipStyle ? (
            <motion.div
              key={hoveredShape.region.id}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.97 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              style={tooltipStyle}
              className="pointer-events-none absolute z-30 hidden w-64 rounded-xl border border-sand-strong bg-ivory/96 p-3.5 shadow-editorial-md backdrop-blur-md md:block"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="block text-[10px] font-medium tracking-[0.1em] text-ink-muted">
                    {era.label} · {hoveredShape.region.seat}
                  </span>
                  <h3 className="mt-0.5 font-serif-editorial text-base font-bold text-ink">
                    {hoveredShape.region.name}
                  </h3>
                </div>
                <StampBadge
                  text={hoveredShape.region.stampText}
                  color={hoveredShape.region.accentColor}
                  size="sm"
                />
              </div>

              <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-ink-muted">
                {hoveredShape.region.tagline}
              </p>

              <div className="mt-2 border-t border-sand/70 pt-2">
                <span className="block text-[10px] font-semibold tracking-[0.06em] text-forest">
                  當代代表物產與產業
                </span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {hoveredShape.region.eraProducts.map((p) => (
                    <span
                      key={p.name}
                      className="rounded border border-sand bg-washi px-1.5 py-0.5 text-[11px] font-medium text-ink"
                    >
                      {p.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Bottom Legend */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-sand/80 pt-3 text-[11px] text-ink-muted">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-4 rounded-sm border"
              style={{ borderColor: '#B23A2B', backgroundColor: 'rgba(200, 90, 50, 0.15)' }}
            />
            {era.overlayCaption}
          </span>
          {hasToggleableIndigenousLayer && showIndigenousLayer && (
            <span className="inline-flex items-center gap-1.5 text-austronesian">
              <span className="inline-block h-2.5 w-2.5 rotate-45 border border-austronesian bg-austronesian/25" />
              {indigenousLayer.caption}
            </span>
          )}
        </div>
        <span className="text-[11px]">Hover 上浮看轄區 · Click 鎖定詳情</span>
      </div>
    </section>
  );
}
