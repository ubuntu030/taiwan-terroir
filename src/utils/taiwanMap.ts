import { geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countiesTopoRaw from 'taiwan-atlas/counties-mercator-10t.json';
import { COUNTY_MAP_BY_MOI, type CountyProfile } from '../data/taiwanCounties';

interface CountyProperties {
  COUNTYID: string;
  COUNTYCODE: string;
  COUNTYNAME: string;
  COUNTYENG: string;
}

interface CompBorderProperties {
  BORDERLEVEL: string;
  NAME: string;
  ID: string;
  CODE: string;
  ENG: string;
}

export interface CountyGeoShape {
  profile: CountyProfile;
  countyId: string;
  rawName: string;
  pathD: string;
  centroid: [number, number];
  bounds: [[number, number], [number, number]];
  bboxCenter: [number, number];
  area: number;
  hoverScale: number;
  isIslandInset: boolean;
}

export interface InsetBorderShape {
  id: string;
  name: string;
  level: string;
  pathD: string;
  bounds: [[number, number], [number, number]];
}

export const MAP_VIEWBOX = '0 -16 465 636';
export const MAP_WIDTH = 465;
export const MAP_HEIGHT = 636;
export const TROPIC_OF_CANCER_Y = 318;

const ISLAND_MOI_NAMES = new Set(['澎湖縣', '金門縣', '連江縣']);

function computeHoverScale(moiName: string, area: number): number {
  if (moiName === '嘉義市') return 1.36;
  if (moiName === '新竹市' || moiName === '基隆市') return 1.24;
  if (moiName === '臺北市') return 1.18;
  if (ISLAND_MOI_NAMES.has(moiName)) return 1.15;
  if (area < 3600) return 1.09;
  if (area < 6500) return 1.07;
  return 1.055;
}

function buildTaiwanMapData(): {
  shapes: CountyGeoShape[];
  insetBorders: InsetBorderShape[];
} {
  const topology = countiesTopoRaw as unknown as Topology<{
    counties: GeometryCollection<CountyProperties>;
    compBorders: GeometryCollection<CompBorderProperties>;
  }>;

  const countiesGeo = feature(
    topology,
    topology.objects.counties
  ) as FeatureCollection<Geometry, CountyProperties>;

  const compBordersGeo = feature(
    topology,
    topology.objects.compBorders
  ) as FeatureCollection<Geometry, CompBorderProperties>;

  const pathGenerator = geoPath(null);

  const shapes: CountyGeoShape[] = [];

  for (const feat of countiesGeo.features as Feature<Geometry, CountyProperties>[]) {
    const rawName = feat.properties.COUNTYNAME;
    const normalizedName = rawName.replace(/台/g, '臺');
    const profile = COUNTY_MAP_BY_MOI[normalizedName];
    if (!profile) {
      throw new Error(`Missing county profile for "${rawName}" (normalized: "${normalizedName}")`);
    }

    const pathD = pathGenerator(feat) ?? '';
    const bounds = pathGenerator.bounds(feat) as [[number, number], [number, number]];
    const rawCentroid = pathGenerator.centroid(feat) as [number, number];
    const bboxCenter: [number, number] = [
      (bounds[0][0] + bounds[1][0]) / 2,
      (bounds[0][1] + bounds[1][1]) / 2,
    ];
    const centroid: [number, number] =
      Number.isFinite(rawCentroid[0]) && Number.isFinite(rawCentroid[1])
        ? rawCentroid
        : bboxCenter;
    const area = pathGenerator.area(feat);

    shapes.push({
      profile,
      countyId: feat.properties.COUNTYID,
      rawName,
      pathD,
      centroid,
      bounds,
      bboxCenter,
      area,
      hoverScale: computeHoverScale(profile.moiName, area),
      isIslandInset: ISLAND_MOI_NAMES.has(profile.moiName),
    });
  }

  const insetBorders: InsetBorderShape[] = compBordersGeo.features.map((feat) => {
    const bounds = pathGenerator.bounds(feat) as [[number, number], [number, number]];
    return {
      id: feat.properties.ID,
      name: feat.properties.NAME,
      level: feat.properties.BORDERLEVEL,
      pathD: pathGenerator(feat) ?? '',
      bounds,
    };
  });

  return { shapes, insetBorders };
}

const mapData = buildTaiwanMapData();

export const TAIWAN_MAP_SHAPES = mapData.shapes;
export const TAIWAN_INSET_BORDERS = mapData.insetBorders;
