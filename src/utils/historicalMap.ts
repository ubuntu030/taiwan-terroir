import { geoPath } from 'd3-geo';
import { merge } from 'topojson-client';
import type { Geometry } from 'geojson';
import type {
  Topology,
  GeometryCollection,
  Polygon,
  MultiPolygon,
} from 'topojson-specification';
import countiesTopoRaw from 'taiwan-atlas/counties-mercator-10t.json';
import {
  HISTORICAL_ERAS,
  type HistoricalEraId,
  type HistoricalRegion,
} from '../data/historicalEras';
import { AUSTRONESIAN_PRECOMPUTED_SHAPES } from '../data/austronesianShapes';

interface CountyProperties {
  COUNTYID: string;
  COUNTYCODE: string;
  COUNTYNAME: string;
  COUNTYENG: string;
}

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

const ISLAND_INSET_BOXES: Record<string, { x: number; y: number; width: number; height: number }> = {
  連江縣: { x: 20, y: 20, width: 120, height: 120 },
  金門縣: { x: 20, y: 160, width: 120, height: 60 },
  澎湖縣: { x: 20, y: 435, width: 90, height: 130 },
};

function computeHistoricalHoverScale(area: number, countyCount: number): number {
  if (countyCount === 1 && area < 1500) return 1.15;
  if (area < 6500) return 1.075;
  if (area < 14000) return 1.055;
  return 1.042;
}

function buildHistoricalShapes(): Record<HistoricalEraId, HistoricalRegionShape[]> {
  const topology = countiesTopoRaw as unknown as Topology<{
    counties: GeometryCollection<CountyProperties>;
  }>;

  type CountyPolygon = Polygon<CountyProperties> | MultiPolygon<CountyProperties>;

  const allGeoms = topology.objects.counties.geometries;
  const geomByMoiName = new Map<string, CountyPolygon>();

  for (const geom of allGeoms) {
    if (geom.type !== 'Polygon' && geom.type !== 'MultiPolygon') continue;
    const countyName = geom.properties?.COUNTYNAME;
    if (!countyName) continue;
    const normalized = countyName.replace(/台/g, '臺');
    geomByMoiName.set(normalized, geom);
  }

  const pathGen = geoPath(null);
  const result = {} as Record<HistoricalEraId, HistoricalRegionShape[]>;

  for (const era of HISTORICAL_ERAS) {
    if (era.id === 'austronesian') {
      const shapes: HistoricalRegionShape[] = era.regions.map((region) => {
        const pre = AUSTRONESIAN_PRECOMPUTED_SHAPES[region.id];
        if (!pre) {
          throw new Error(`Missing precomputed shape for Austronesian region "${region.id}"`);
        }
        return {
          region,
          pathD: pre.pathD,
          centroid: pre.centroid,
          bounds: pre.bounds,
          bboxCenter: pre.bboxCenter,
          area: pre.area,
          hoverScale: pre.hoverScale,
          insetHitAreas: pre.insetHitAreas,
        };
      });
      result[era.id] = shapes;
      continue;
    }

    const shapes: HistoricalRegionShape[] = [];

    for (const region of era.regions) {
      const matchedGeoms: CountyPolygon[] = [];
      for (const moiName of region.countyMoiNames) {
        const g = geomByMoiName.get(moiName);
        if (!g) {
          throw new Error(`Historical region "${region.id}" references unknown county "${moiName}"`);
        }
        matchedGeoms.push(g);
      }

      const mergedGeometry = merge(topology, matchedGeoms) as Geometry;
      const pathD = pathGen(mergedGeometry) ?? '';
      const bounds = pathGen.bounds(mergedGeometry) as [[number, number], [number, number]];
      const area = pathGen.area(mergedGeometry);

      // If a region mixes Penghu with Taiwan mainland (e.g., 清末 臺南府),
      // compute scale anchor from the mainland polygons so the landmass doesn't pull toward the sea.
      const mainlandNames = region.countyMoiNames.filter((n) => n !== '澎湖縣');
      const centerGeoms =
        mainlandNames.length > 0 && region.countyMoiNames.includes('澎湖縣')
          ? mainlandNames.map((n) => geomByMoiName.get(n)!).filter(Boolean)
          : matchedGeoms;

      const centerGeometry =
        centerGeoms.length === matchedGeoms.length
          ? mergedGeometry
          : (merge(topology, centerGeoms) as Geometry);

      const centerBounds = pathGen.bounds(centerGeometry) as [[number, number], [number, number]];
      const bboxCenter: [number, number] = [
        (centerBounds[0][0] + centerBounds[1][0]) / 2,
        (centerBounds[0][1] + centerBounds[1][1]) / 2,
      ];
      const rawCentroid = pathGen.centroid(centerGeometry) as [number, number];
      const centroid: [number, number] =
        Number.isFinite(rawCentroid[0]) && Number.isFinite(rawCentroid[1])
          ? rawCentroid
          : bboxCenter;

      const insetHitAreas = region.countyMoiNames
        .map((n) => ISLAND_INSET_BOXES[n])
        .filter((box): box is { x: number; y: number; width: number; height: number } => Boolean(box));

      shapes.push({
        region,
        pathD,
        centroid,
        bounds,
        bboxCenter,
        area,
        hoverScale: computeHistoricalHoverScale(area, region.countyMoiNames.length),
        insetHitAreas,
      });
    }

    result[era.id] = shapes;
  }

  return result;
}

export const HISTORICAL_MAP_SHAPES = buildHistoricalShapes();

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
