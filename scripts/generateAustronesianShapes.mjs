import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { geoPath } from 'd3-geo';
import { merge } from 'topojson-client';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_FILE = path.join(ROOT_DIR, 'src', 'data', 'austronesianShapes.ts');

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

const REGION_ORDER = [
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

function computeHoverScale(regionId, area) {
  if (regionId === 'austro-lanyu-tao') return 1.32;
  if (regionId === 'austro-strait-islands') return 1.12;
  if (area < 4500) return 1.08;
  if (area < 9000) return 1.06;
  return 1.045;
}

async function main() {
  const topology = require('taiwan-atlas/towns-mercator-10t.json');
  const geometries = topology.objects.towns.geometries;
  const pathGen = geoPath(null);

  const groupedGeoms = new Map(REGION_ORDER.map((id) => [id, []]));
  const penghuGeoms = [];
  let matchedCount = 0;
  const unassigned = [];

  for (const geom of geometries) {
    const rawCounty = geom.properties?.COUNTYNAME || '';
    const county = rawCounty.replace(/台/g, '臺');
    const town = geom.properties?.TOWNNAME || '';
    const regionId = classifyTown(county, town);

    if (!regionId) {
      unassigned.push(`${county}:${town}`);
      continue;
    }

    matchedCount += 1;
    groupedGeoms.get(regionId).push(geom);
    if (county === '澎湖縣') {
      penghuGeoms.push(geom);
    }
  }

  if (unassigned.length > 0) {
    throw new Error(`Unassigned townships found: ${unassigned.join(', ')}`);
  }
  if (matchedCount !== 368) {
    throw new Error(`Expected 368 townships, matched ${matchedCount}`);
  }

  const shapesRecord = {};

  for (const regionId of REGION_ORDER) {
    const geoms = groupedGeoms.get(regionId);
    if (!geoms || geoms.length === 0) {
      throw new Error(`No geometries matched for region ${regionId}`);
    }

    const merged = merge(topology, geoms);
    const rawPathD = pathGen(merged) || '';
    const pathD = rawPathD.replace(/-?\d+\.\d+/g, (n) => Number(n).toFixed(1));
    const bounds = pathGen.bounds(merged);
    const area = Math.round(pathGen.area(merged));

    // Anchor Penghu for strait islands so scaling doesn't pull across the sea toward Matsu/Kinmen
    const anchorGeometry =
      regionId === 'austro-strait-islands' && penghuGeoms.length > 0
        ? merge(topology, penghuGeoms)
        : merged;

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

    shapesRecord[regionId] = {
      pathD,
      centroid,
      bounds: [
        [round1(bounds[0][0]), round1(bounds[0][1])],
        [round1(bounds[1][0]), round1(bounds[1][1])],
      ],
      bboxCenter,
      area,
      hoverScale: computeHoverScale(regionId, area),
      insetHitAreas,
    };

    console.log(
      `[OK] ${regionId}: ${geoms.length} towns, area=${area}, pathLen=${pathD.length}, center=${bboxCenter.join(',')}`
    );
  }

  const tsContent = `// Auto-generated by scripts/generateAustronesianShapes.mjs from taiwan-atlas/towns-mercator-10t.json
// Do not edit manually; re-run the generator script if township mappings change.

export interface AustronesianPrecomputedShape {
  pathD: string;
  centroid: [number, number];
  bounds: [[number, number], [number, number]];
  bboxCenter: [number, number];
  area: number;
  hoverScale: number;
  insetHitAreas: { x: number; y: number; width: number; height: number }[];
}

export const AUSTRONESIAN_PRECOMPUTED_SHAPES: Record<string, AustronesianPrecomputedShape> = ${JSON.stringify(
    shapesRecord,
    null,
    2
  )};
`;

  await fs.writeFile(OUTPUT_FILE, tsContent, 'utf8');
  console.log(`\nSuccessfully matched ${matchedCount}/368 towns and wrote ${OUTPUT_FILE}`);
}

main().catch((err) => {
  console.error('Generation failed:', err);
  process.exit(1);
});
