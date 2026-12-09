import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoPath } from 'd3-geo';
import { feature, merge } from 'topojson-client';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

const TAIWAN_OUTPUT_FILE = path.join(ROOT_DIR, 'src', 'data', 'precomputedTaiwanMap.ts');
const HISTORICAL_OUTPUT_FILE = path.join(ROOT_DIR, 'src', 'data', 'precomputedHistoricalMap.ts');

const ISLAND_MOI_NAMES = new Set(['澎湖縣', '金門縣', '連江縣']);

const ISLAND_INSET_BOXES = {
  連江縣: { x: 20, y: 20, width: 120, height: 120 },
  金門縣: { x: 20, y: 160, width: 120, height: 60 },
  澎湖縣: { x: 20, y: 435, width: 90, height: 130 },
};

const NORTH_HIGHLAND = new Set([
  '新北市:烏來區',
  '桃園市:復興區',
  '新竹縣:尖石鄉',
  '新竹縣:五峰鄉',
  '苗栗縣:泰安鄉',
  '苗栗縣:南庄鄉',
  '苗栗縣:獅潭鄉',
  '臺中市:和平區',
  '宜蘭縣:大同鄉',
  '宜蘭縣:南澳鄉',
  '南投縣:仁愛鄉',
  '花蓮縣:秀林鄉',
  '花蓮縣:萬榮鄉',
]);

const CENTRAL_HIGHLAND = new Set([
  '南投縣:魚池鄉',
  '南投縣:水里鄉',
  '南投縣:鹿谷鄉',
  '南投縣:信義鄉',
  '嘉義縣:阿里山鄉',
  '嘉義縣:番路鄉',
  '嘉義縣:梅山鄉',
  '嘉義縣:大埔鄉',
  '高雄市:那瑪夏區',
  '高雄市:桃源區',
  '高雄市:六龜區',
  '高雄市:甲仙區',
  '花蓮縣:卓溪鄉',
  '臺東縣:海端鄉',
  '臺東縣:延平鄉',
]);

const SOUTH_PAIWAN_RUKAI = new Set([
  '高雄市:茂林區',
  '屏東縣:三地門鄉',
  '屏東縣:霧臺鄉',
  '屏東縣:瑪家鄉',
  '屏東縣:泰武鄉',
  '屏東縣:來義鄉',
  '屏東縣:春日鄉',
  '屏東縣:獅子鄉',
  '屏東縣:牡丹鄉',
  '屏東縣:滿州鄉',
  '屏東縣:恆春鎮',
  '屏東縣:車城鄉',
  '屏東縣:枋山鄉',
  '臺東縣:金峰鄉',
  '臺東縣:達仁鄉',
  '臺東縣:大武鄉',
  '臺東縣:太麻里鄉',
]);

const AUSTRONESIAN_REGION_ORDER = [
  'austro-north-plains',
  'austro-north-highlands',
  'austro-central-plains',
  'austro-central-highlands',
  'austro-south-plains',
  'austro-south-paiwan-rukai',
  'austro-east-coast-valley',
  'austro-lanyu-tao',
  'austro-strait-islands',
];

function classifyTown(county, town) {
  const key = `${county}:${town}`;
  if (county === '臺東縣' && town === '蘭嶼鄉') return 'austro-lanyu-tao';
  if (county === '澎湖縣' || county === '金門縣' || county === '連江縣') {
    return 'austro-strait-islands';
  }
  if (NORTH_HIGHLAND.has(key)) return 'austro-north-highlands';
  if (CENTRAL_HIGHLAND.has(key)) return 'austro-central-highlands';
  if (SOUTH_PAIWAN_RUKAI.has(key)) return 'austro-south-paiwan-rukai';
  if (county === '花蓮縣' || county === '臺東縣') return 'austro-east-coast-valley';
  if (
    county === '基隆市' ||
    county === '臺北市' ||
    county === '新北市' ||
    county === '桃園市' ||
    county === '新竹市' ||
    county === '新竹縣' ||
    county === '宜蘭縣'
  ) {
    return 'austro-north-plains';
  }
  if (
    county === '苗栗縣' ||
    county === '臺中市' ||
    county === '彰化縣' ||
    county === '南投縣' ||
    county === '雲林縣'
  ) {
    return 'austro-central-plains';
  }
  if (
    county === '嘉義市' ||
    county === '嘉義縣' ||
    county === '臺南市' ||
    county === '高雄市' ||
    county === '屏東縣'
  ) {
    return 'austro-south-plains';
  }
  return null;
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function douglasPeucker(pts, eps) {
  if (pts.length <= 2) return pts;
  let maxDistSq = 0;
  let splitIdx = 0;
  const [x1, y1] = pts[0];
  const [x2, y2] = pts[pts.length - 1];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;

  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i];
    let distSq;
    if (lenSq === 0) {
      distSq = (px - x1) ** 2 + (py - y1) ** 2;
    } else {
      const u = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
      distSq = (px - (x1 + u * dx)) ** 2 + (py - (y1 + u * dy)) ** 2;
    }
    if (distSq > maxDistSq) {
      maxDistSq = distSq;
      splitIdx = i;
    }
  }

  if (maxDistSq > eps * eps) {
    const left = douglasPeucker(pts.slice(0, splitIdx + 1), eps);
    const right = douglasPeucker(pts.slice(splitIdx), eps);
    return left.slice(0, -1).concat(right);
  }
  return [pts[0], pts[pts.length - 1]];
}

/**
 * Simplifies every shared arc once in planar SVG coordinates so adjacent
 * polygons remain 100% watertight with zero gaps or overlaps.
 */
function simplifyTopology(rawTopology, eps) {
  const topology = JSON.parse(JSON.stringify(rawTopology));
  const [sx, sy] = topology.transform?.scale ?? [1, 1];
  const [tx, ty] = topology.transform?.translate ?? [0, 0];
  const hasTransform = Boolean(topology.transform);
  delete topology.transform;

  topology.arcs = topology.arcs.map((arc) => {
    let x = 0;
    let y = 0;
    const abs = arc.map(([px, py]) => {
      if (hasTransform) {
        x += px;
        y += py;
        return [x * sx + tx, y * sy + ty];
      }
      return [px, py];
    });

    const isClosedLoop =
      abs.length >= 4 &&
      abs[0][0] === abs[abs.length - 1][0] &&
      abs[0][1] === abs[abs.length - 1][1];

    if (isClosedLoop) {
      const mid = Math.floor(abs.length / 2);
      const simplified = douglasPeucker(abs.slice(0, mid + 1), eps)
        .slice(0, -1)
        .concat(douglasPeucker(abs.slice(mid), eps));
      return simplified.length >= 4 ? simplified : abs;
    }

    return douglasPeucker(abs, eps);
  });

  return topology;
}

function encodeRelativeSubpath(points, roundFn) {
  const rounded = points.map(([x, y]) => [roundFn(x), roundFn(y)]);
  let prevX = rounded[0][0];
  let prevY = rounded[0][1];
  const deltas = [];

  for (let i = 1; i < rounded.length; i++) {
    const dx = roundFn(rounded[i][0] - prevX);
    const dy = roundFn(rounded[i][1] - prevY);
    if (dx === 0 && dy === 0) continue;
    deltas.push(`${dx},${dy}`);
    prevX = rounded[i][0];
    prevY = rounded[i][1];
  }

  return { start: `${rounded[0][0]},${rounded[0][1]}`, deltas };
}

function compactSvgPath(rawPathD) {
  if (!rawPathD) return '';
  const parts = [];
  const subpathRegex = /M([^MzZ]+)(Z)?/gi;
  let match;

  while ((match = subpathRegex.exec(rawPathD)) !== null) {
    const body = match[1];
    const hasClose = Boolean(match[2]);
    const points = body
      .split('L')
      .map((pair) => pair.split(',').map(Number))
      .filter((pair) => pair.length === 2 && Number.isFinite(pair[0]) && Number.isFinite(pair[1]));

    if (points.length < 2) continue;

    let encoded = encodeRelativeSubpath(points, round1);
    // Guardrail: prevent tiny offshore islets from collapsing at 0.1px rounding
    if (encoded.deltas.length < 2) {
      encoded = encodeRelativeSubpath(points, round2);
    }
    if (encoded.deltas.length === 0) continue;

    parts.push(`M${encoded.start}l${encoded.deltas.join(' ')}${hasClose ? 'z' : ''}`);
  }

  return parts.join('');
}

function computeModernHoverScale(moiName, area) {
  if (moiName === '嘉義市') return 1.36;
  if (moiName === '新竹市' || moiName === '基隆市') return 1.24;
  if (moiName === '臺北市') return 1.18;
  if (ISLAND_MOI_NAMES.has(moiName)) return 1.15;
  if (area < 3600) return 1.09;
  if (area < 6500) return 1.07;
  return 1.055;
}

function computeHistoricalHoverScale(area, countyCount) {
  if (countyCount === 1 && area < 1500) return 1.15;
  if (area < 6500) return 1.075;
  if (area < 14000) return 1.055;
  return 1.042;
}

function computeAustronesianHoverScale(regionId, area) {
  if (regionId === 'austro-lanyu-tao') return 1.32;
  if (regionId === 'austro-strait-islands') return 1.12;
  if (area < 4500) return 1.08;
  if (area < 9000) return 1.06;
  return 1.045;
}

async function loadTsModule(tsPath) {
  const source = await fs.readFile(tsPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const mod = { exports: {} };
  const dir = path.dirname(tsPath);
  const customRequire = (specifier) => {
    if (specifier.startsWith('.')) {
      const resolvedTs = path.resolve(dir, `${specifier}.ts`);
      const syncSource = require('node:fs').readFileSync(resolvedTs, 'utf8');
      const syncOut = ts.transpileModule(syncSource, {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
        },
      });
      const subMod = { exports: {} };
      const subFn = new Function('exports', 'require', 'module', syncOut.outputText);
      subFn(subMod.exports, customRequire, subMod);
      return subMod.exports;
    }
    return require(specifier);
  };
  const fn = new Function('exports', 'require', 'module', transpiled.outputText);
  fn(mod.exports, customRequire, mod);
  return mod.exports;
}

function buildModernTaiwanData(rawCountiesTopo, simpCountiesTopo, pathGen) {
  const rawCountiesGeo = feature(rawCountiesTopo, rawCountiesTopo.objects.counties);
  const simpCountiesGeo = feature(simpCountiesTopo, simpCountiesTopo.objects.counties);
  const rawBordersGeo = feature(rawCountiesTopo, rawCountiesTopo.objects.compBorders);

  const simpByCountyId = new Map();
  for (const feat of simpCountiesGeo.features) {
    simpByCountyId.set(feat.properties.COUNTYID, feat);
  }

  const shapes = rawCountiesGeo.features.map((rawFeat) => {
    const rawName = rawFeat.properties.COUNTYNAME;
    const moiName = rawName.replace(/台/g, '臺');
    const countyId = rawFeat.properties.COUNTYID;
    const simpFeat = simpByCountyId.get(countyId);
    if (!simpFeat) {
      throw new Error(`Missing simplified county feature for ${moiName} (${countyId})`);
    }

    const pathD = compactSvgPath(pathGen(simpFeat) || '');
    const bounds = pathGen.bounds(rawFeat);
    const rawCentroid = pathGen.centroid(rawFeat);
    const bboxCenter = [
      round2((bounds[0][0] + bounds[1][0]) / 2),
      round2((bounds[0][1] + bounds[1][1]) / 2),
    ];
    const centroid =
      Number.isFinite(rawCentroid[0]) && Number.isFinite(rawCentroid[1])
        ? [round2(rawCentroid[0]), round2(rawCentroid[1])]
        : bboxCenter;
    const area = round2(pathGen.area(rawFeat));

    return {
      moiName,
      countyId,
      rawName,
      pathD,
      centroid,
      bounds: [
        [round2(bounds[0][0]), round2(bounds[0][1])],
        [round2(bounds[1][0]), round2(bounds[1][1])],
      ],
      bboxCenter,
      area,
      hoverScale: computeModernHoverScale(moiName, area),
      isIslandInset: ISLAND_MOI_NAMES.has(moiName),
    };
  });

  const insetBorders = rawBordersGeo.features.map((feat) => {
    const bounds = pathGen.bounds(feat);
    return {
      id: feat.properties.ID,
      name: feat.properties.NAME,
      level: feat.properties.BORDERLEVEL,
      pathD: compactSvgPath(pathGen(feat) || ''),
      bounds: [
        [round2(bounds[0][0]), round2(bounds[0][1])],
        [round2(bounds[1][0]), round2(bounds[1][1])],
      ],
    };
  });

  return { shapes, insetBorders };
}

function buildAustronesianShapes(rawTownsTopo, simpTownsTopo, pathGen) {
  const rawGeoms = rawTownsTopo.objects.towns.geometries;
  const simpGeoms = simpTownsTopo.objects.towns.geometries;

  const groupedRaw = new Map(AUSTRONESIAN_REGION_ORDER.map((id) => [id, []]));
  const groupedSimp = new Map(AUSTRONESIAN_REGION_ORDER.map((id) => [id, []]));
  const penghuRaw = [];
  let matchedCount = 0;

  for (let i = 0; i < rawGeoms.length; i++) {
    const rawGeom = rawGeoms[i];
    const simpGeom = simpGeoms[i];
    const rawCounty = rawGeom.properties?.COUNTYNAME || '';
    const county = rawCounty.replace(/台/g, '臺');
    const town = rawGeom.properties?.TOWNNAME || '';
    const regionId = classifyTown(county, town);

    if (!regionId) {
      throw new Error(`Unassigned township found: ${county}:${town}`);
    }

    matchedCount += 1;
    groupedRaw.get(regionId).push(rawGeom);
    groupedSimp.get(regionId).push(simpGeom);
    if (county === '澎湖縣') {
      penghuRaw.push(rawGeom);
    }
  }

  if (matchedCount !== 368) {
    throw new Error(`Expected 368 townships, matched ${matchedCount}`);
  }

  const record = {};

  for (const regionId of AUSTRONESIAN_REGION_ORDER) {
    const rawList = groupedRaw.get(regionId);
    const simpList = groupedSimp.get(regionId);
    const rawMerged = merge(rawTownsTopo, rawList);
    const simpMerged = merge(simpTownsTopo, simpList);

    const pathD = compactSvgPath(pathGen(simpMerged) || '');
    const bounds = pathGen.bounds(rawMerged);
    const area = Math.round(pathGen.area(rawMerged));

    const anchorGeometry =
      regionId === 'austro-strait-islands' && penghuRaw.length > 0
        ? merge(rawTownsTopo, penghuRaw)
        : rawMerged;

    const anchorBounds = pathGen.bounds(anchorGeometry);
    const bboxCenter = [
      round1((anchorBounds[0][0] + anchorBounds[1][0]) / 2),
      round1((anchorBounds[0][1] + anchorBounds[1][1]) / 2),
    ];
    const rawCentroid = pathGen.centroid(anchorGeometry);
    const centroid =
      Number.isFinite(rawCentroid[0]) && Number.isFinite(rawCentroid[1])
        ? [round1(rawCentroid[0]), round1(rawCentroid[1])]
        : bboxCenter;

    let insetHitAreas = [];
    if (regionId === 'austro-lanyu-tao') {
      insetHitAreas = [{ x: 350, y: 554, width: 42, height: 44 }];
    } else if (regionId === 'austro-strait-islands') {
      insetHitAreas = [
        { x: 20, y: 20, width: 120, height: 120 },
        { x: 20, y: 160, width: 120, height: 60 },
        { x: 20, y: 435, width: 90, height: 130 },
      ];
    }

    record[regionId] = {
      pathD,
      centroid,
      bounds: [
        [round1(bounds[0][0]), round1(bounds[0][1])],
        [round1(bounds[1][0]), round1(bounds[1][1])],
      ],
      bboxCenter,
      area,
      hoverScale: computeAustronesianHoverScale(regionId, area),
      insetHitAreas,
    };
  }

  return record;
}

function buildCountyIndex(topology) {
  const map = new Map();
  for (const geom of topology.objects.counties.geometries) {
    if (geom.type !== 'Polygon' && geom.type !== 'MultiPolygon') continue;
    const countyName = geom.properties?.COUNTYNAME;
    if (!countyName) continue;
    map.set(countyName.replace(/台/g, '臺'), geom);
  }
  return map;
}

async function buildHistoricalData(rawCountiesTopo, simpCountiesTopo, rawTownsTopo, simpTownsTopo, pathGen) {
  const { HISTORICAL_ERAS } = await loadTsModule(path.join(ROOT_DIR, 'src', 'data', 'historicalEras.ts'));
  const rawGeomByMoi = buildCountyIndex(rawCountiesTopo);
  const simpGeomByMoi = buildCountyIndex(simpCountiesTopo);

  const result = {};

  for (const era of HISTORICAL_ERAS) {
    if (era.id === 'austronesian') {
      result[era.id] = buildAustronesianShapes(rawTownsTopo, simpTownsTopo, pathGen);
      continue;
    }

    const eraRecord = {};

    for (const region of era.regions) {
      const rawMatched = [];
      const simpMatched = [];

      for (const moiName of region.countyMoiNames) {
        const rg = rawGeomByMoi.get(moiName);
        const sg = simpGeomByMoi.get(moiName);
        if (!rg || !sg) {
          throw new Error(`Historical region "${region.id}" references unknown county "${moiName}"`);
        }
        rawMatched.push(rg);
        simpMatched.push(sg);
      }

      const rawMerged = merge(rawCountiesTopo, rawMatched);
      const simpMerged = merge(simpCountiesTopo, simpMatched);

      const pathD = compactSvgPath(pathGen(simpMerged) || '');
      const bounds = pathGen.bounds(rawMerged);
      const area = round2(pathGen.area(rawMerged));

      const mainlandNames = region.countyMoiNames.filter((n) => n !== '澎湖縣');
      const centerGeoms =
        mainlandNames.length > 0 && region.countyMoiNames.includes('澎湖縣')
          ? mainlandNames.map((n) => rawGeomByMoi.get(n)).filter(Boolean)
          : rawMatched;

      const centerGeometry =
        centerGeoms.length === rawMatched.length
          ? rawMerged
          : merge(rawCountiesTopo, centerGeoms);

      const centerBounds = pathGen.bounds(centerGeometry);
      const bboxCenter = [
        round2((centerBounds[0][0] + centerBounds[1][0]) / 2),
        round2((centerBounds[0][1] + centerBounds[1][1]) / 2),
      ];
      const rawCentroid = pathGen.centroid(centerGeometry);
      const centroid =
        Number.isFinite(rawCentroid[0]) && Number.isFinite(rawCentroid[1])
          ? [round2(rawCentroid[0]), round2(rawCentroid[1])]
          : bboxCenter;

      const insetHitAreas = region.countyMoiNames
        .map((n) => ISLAND_INSET_BOXES[n])
        .filter(Boolean);

      eraRecord[region.id] = {
        pathD,
        centroid,
        bounds: [
          [round2(bounds[0][0]), round2(bounds[0][1])],
          [round2(bounds[1][0]), round2(bounds[1][1])],
        ],
        bboxCenter,
        area,
        hoverScale: computeHistoricalHoverScale(area, region.countyMoiNames.length),
        insetHitAreas,
      };
    }

    result[era.id] = eraRecord;
  }

  return result;
}

async function main() {
  const rawCountiesTopo = require('taiwan-atlas/counties-mercator-10t.json');
  const rawTownsTopo = require('taiwan-atlas/towns-mercator-10t.json');

  const simpCountiesTopo = simplifyTopology(rawCountiesTopo, 0.32);
  const simpTownsTopo = simplifyTopology(rawTownsTopo, 0.35);
  const pathGen = geoPath(null);

  const modernData = buildModernTaiwanData(rawCountiesTopo, simpCountiesTopo, pathGen);
  const historicalData = await buildHistoricalData(
    rawCountiesTopo,
    simpCountiesTopo,
    rawTownsTopo,
    simpTownsTopo,
    pathGen
  );

  const taiwanTs = `// Auto-generated by scripts/generateMapShapes.mjs from taiwan-atlas/counties-mercator-10t.json
// Do not edit manually; run \`npm run generate:maps\` to regenerate.

export interface PrecomputedCountyShape {
  moiName: string;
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

export interface PrecomputedInsetBorder {
  id: string;
  name: string;
  level: string;
  pathD: string;
  bounds: [[number, number], [number, number]];
}

export const PRECOMPUTED_TAIWAN_SHAPES: PrecomputedCountyShape[] = ${JSON.stringify(
    modernData.shapes,
    null,
    2
  )};

export const PRECOMPUTED_INSET_BORDERS: PrecomputedInsetBorder[] = ${JSON.stringify(
    modernData.insetBorders,
    null,
    2
  )};
`;

  const historicalTs = `// Auto-generated by scripts/generateMapShapes.mjs from taiwan-atlas TopoJSON
// Do not edit manually; run \`npm run generate:maps\` to regenerate.

import type { HistoricalEraId } from './historicalMeta';

export interface PrecomputedHistoricalShape {
  pathD: string;
  centroid: [number, number];
  bounds: [[number, number], [number, number]];
  bboxCenter: [number, number];
  area: number;
  hoverScale: number;
  insetHitAreas: { x: number; y: number; width: number; height: number }[];
}

export const PRECOMPUTED_HISTORICAL_SHAPES: Record<
  HistoricalEraId,
  Record<string, PrecomputedHistoricalShape>
> = ${JSON.stringify(historicalData, null, 2)};
`;

  await fs.writeFile(TAIWAN_OUTPUT_FILE, taiwanTs, 'utf8');
  await fs.writeFile(HISTORICAL_OUTPUT_FILE, historicalTs, 'utf8');

  console.log(
    `[OK] Wrote ${TAIWAN_OUTPUT_FILE} (${(Buffer.byteLength(taiwanTs) / 1024).toFixed(1)} KB, ${modernData.shapes.length} counties)`
  );
  console.log(
    `[OK] Wrote ${HISTORICAL_OUTPUT_FILE} (${(Buffer.byteLength(historicalTs) / 1024).toFixed(1)} KB, ${Object.keys(historicalData).length} eras)`
  );
}

main().catch((err) => {
  console.error('Map shape generation failed:', err);
  process.exit(1);
});
