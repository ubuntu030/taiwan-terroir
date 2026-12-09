import type {
  HistoricalEraId,
  HistoricalEraProfile,
  HistoricalRegion,
} from '../data/historicalEras';
import { PRECOMPUTED_HISTORICAL_SHAPES } from '../data/precomputedHistoricalMap';

export interface HistoricalRegionShape {
  region: HistoricalRegion;
  pathD: string;
  centroid: [number, number];
  bounds: [[number, number], [number, number]];
  bboxCenter: [number, number];
  area: number;
  hoverScale: number;
  insetHitAreas: { x: number; y: number; width: number; height: number }[];
}

export interface EraCartographicLine {
  d: string;
  stroke: string;
  strokeWidth: number;
  dashArray?: string;
  label?: string;
}

const cachedEraShapes: Partial<Record<HistoricalEraId, HistoricalRegionShape[]>> = {};

export function getHistoricalEraShapes(era: HistoricalEraProfile): HistoricalRegionShape[] {
  const cached = cachedEraShapes[era.id];
  if (cached) return cached;

  const precomputed = PRECOMPUTED_HISTORICAL_SHAPES[era.id];
  const shapes: HistoricalRegionShape[] = era.regions.map((region) => {
    const shape = precomputed?.[region.id];
    if (!shape) {
      throw new Error(`Missing precomputed historical shape for "${era.id}/${region.id}"`);
    }
    return {
      region,
      pathD: shape.pathD,
      centroid: shape.centroid,
      bounds: shape.bounds,
      bboxCenter: shape.bboxCenter,
      area: shape.area,
      hoverScale: shape.hoverScale,
      insetHitAreas: shape.insetHitAreas,
    };
  });

  cachedEraShapes[era.id] = shapes;
  return shapes;
}

export const ERA_CARTOGRAPHIC_LINES: Record<HistoricalEraId, EraCartographicLine[]> = {
  austronesian: [
    {
      d: 'M 45 67 Q 180 12 345 31',
      stroke: '#5B676D',
      strokeWidth: 1.25,
      dashArray: '3 3',
      label: '閩海—北臺史前航路',
    },
    {
      d: 'M 377 231 Q 398 390 369 571',
      stroke: '#1E6173',
      strokeWidth: 1.5,
      dashArray: '5 3',
      label: '黑潮與台灣玉東岸航線',
    },
    {
      d: 'M 298 448 Q 332 520 369 571',
      stroke: '#2B6258',
      strokeWidth: 1.25,
      dashArray: '3 3',
      label: '東臺灣—南島海域連通',
    },
  ],
  'dutch-spanish': [
    {
      d: 'M 14 345 Q 78 380 144 392',
      stroke: '#A94F30',
      strokeWidth: 1.4,
      dashArray: '4 3',
      label: 'VOC 大員航路',
    },
    {
      d: 'M 442 6 Q 418 16 393 29',
      stroke: '#2E566B',
      strokeWidth: 1.3,
      dashArray: '4 3',
      label: '馬尼拉—雞籠航線',
    },
  ],
  'ming-zheng': [
    {
      d: 'M 84 189 Q 45 340 64 488 Q 106 445 146 392',
      stroke: '#9E482A',
      strokeWidth: 1.6,
      dashArray: '5 3',
      label: '1661 鄭成功東征航線',
    },
  ],
  'qing-early': [
    {
      d: 'M 358 58 Q 318 118 282 174 Q 248 232 238 308 Q 226 392 222 496',
      stroke: '#B23A2B',
      strokeWidth: 1.9,
      dashArray: '6 3',
      label: '1760 土牛紅線番界',
    },
  ],
  'qing-province': [
    {
      d: 'M 393 33 L 367 41 L 325 68 L 271 93',
      stroke: '#1E2D28',
      strokeWidth: 2,
      dashArray: '3 2',
      label: '1887–1893 劉銘傳鐵路',
    },
  ],
  'japanese-era': [
    {
      d: 'M 393 33 L 367 41 L 325 68 L 271 93 L 248 192 L 206 232 L 191 321 L 162 390 L 174 465',
      stroke: '#2C241E',
      strokeWidth: 1.85,
      dashArray: '5 2 1.5 2',
      label: '1908 縱貫線鐵路',
    },
    {
      d: 'M 372 236 L 340 316 L 306 454',
      stroke: '#4B554E',
      strokeWidth: 1.35,
      dashArray: '4 3',
      label: '1926 臺東線鐵道',
    },
  ],
};
