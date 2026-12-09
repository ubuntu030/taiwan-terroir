import {
  PRECOMPUTED_INSET_BORDERS,
  PRECOMPUTED_TAIWAN_SHAPES,
} from '../data/precomputedTaiwanMap';
import { COUNTY_MAP_BY_MOI, type CountyProfile } from '../data/taiwanCounties';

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

export const TAIWAN_MAP_SHAPES: CountyGeoShape[] = PRECOMPUTED_TAIWAN_SHAPES.map((item) => {
  const profile = COUNTY_MAP_BY_MOI[item.moiName];
  if (!profile) {
    throw new Error(`Missing county profile for "${item.rawName}" (normalized: "${item.moiName}")`);
  }
  return {
    profile,
    countyId: item.countyId,
    rawName: item.rawName,
    pathD: item.pathD,
    centroid: item.centroid,
    bounds: item.bounds,
    bboxCenter: item.bboxCenter,
    area: item.area,
    hoverScale: item.hoverScale,
    isIslandInset: item.isIslandInset,
  };
});

export const TAIWAN_INSET_BORDERS: InsetBorderShape[] = PRECOMPUTED_INSET_BORDERS;
