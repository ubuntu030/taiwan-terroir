import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { optimizeSingleImage } from './optimizeImages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images', 'indigenous');
const RAW_CACHE_DIR = path.join(__dirname, '.cache', 'indigenous-raw');

const USER_AGENT =
  'TaiwanTerroirHistoricalAtlas/1.0 (https://github.com/ubuntu030/taiwan-terroir; educational archival atlas)';

const TARGET_IMAGES = [
  {
    slug: 'dutch-1640-formosa-map.jpg',
    title: 'File:1640 Map of Formosa-Taiwan by Dutch 荷蘭人所繪福爾摩沙-臺灣.jpg',
  },
  {
    slug: 'dapper-1670-formosa-natives.jpg',
    title: 'File:Dapper - 1670 - Gedenkwaerdig bedryf - UB Radboud Uni Nijmegen - 180148540 042.jpg',
  },
  {
    slug: 'blaeu-tayouan-zeelandia.jpg',
    title: 'File:Atlas Blaeu-Van der Hem - Taioan.jpg',
  },
  {
    slug: 'sinkan-manuscript-1754.jpg',
    title: 'File:Sinckan Manuscripts 1754.jpg',
  },
  {
    slug: 'kangxi-taiwan-map-detail.jpg',
    title: 'File:康熙臺灣輿圖.jpg',
  },
  {
    slug: 'han-indigenous-contract-1860.jpg',
    title: 'File:Contract between Han Chinese people and the aborigines in Taiwan 1860.jpg',
  },
  {
    slug: 'rover-expedition-1867.jpg',
    title: 'File:Formosa Expedition 1867.jpg',
  },
  {
    slug: 'mudan-incident-1874.jpg',
    title: 'File:TaiwanShuppei.jpg',
  },
  {
    slug: 'torii-kaliwan-kavalan.jpg',
    title: 'File:鳥居龍藏所攝加禮宛噶瑪蘭族人.jpg',
  },
  {
    slug: 'torii-atayal-tattooed-woman.jpg',
    title: 'File:鳥居龍藏所攝紋面泰雅族女人.jpg',
  },
  {
    slug: 'plains-aborigines-1900.jpg',
    title: 'File:Plains aborigines of Taiwan circa 1900.jpg',
  },
  {
    slug: 'yami-tatala-boats.jpg',
    title: 'File:Ships of Yami tribe, Formosa.jpg',
  },
  {
    slug: 'bunun-attire-loc.jpg',
    title: 'File:Bunum man (Formosa) LCCN2016851541.jpg',
  },
  {
    slug: 'rukai-chief-attire.jpg',
    title: 'File:Rukai chief.jpg',
  },
  {
    slug: 'thao-sun-moon-lake-pestle.jpg',
    title: 'File:亜細亜大観 04 106 "日月潭の杵頭 （臺灣）".jpg',
  },
  {
    slug: 'mona-rudao-seediq-leaders.jpg',
    title: 'File:Mona Rudao and Seediq tribal leaders.jpg',
  },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isValidImageBuffer(buf) {
  if (!buf || buf.length <= 8192) return false;
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8;
  const isPng =
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  return isJpeg || isPng;
}

async function fetchJsonWithRetry(url, maxAttempts = 4) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
      },
    });
    if (res.status === 429 || res.status === 503) {
      const waitMs = 3500 * attempt;
      console.warn(`Rate limited (${res.status}), waiting ${waitMs}ms...`);
      await sleep(waitMs);
      continue;
    }
    if (!res.ok) {
      throw new Error(`API HTTP ${res.status} for ${url}`);
    }
    return await res.json();
  }
  throw new Error(`Exceeded max retry attempts for ${url}`);
}

async function downloadBufferWithRetry(url, maxAttempts = 4) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
      },
    });
    if (res.status === 429 || res.status === 503) {
      const waitMs = 3500 * attempt;
      console.warn(`Download throttled (${res.status}) for ${url}, waiting ${waitMs}ms...`);
      await sleep(waitMs);
      continue;
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} downloading ${url}`);
    }
    const arrayBuffer = await res.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    if (!isValidImageBuffer(buf)) {
      throw new Error(`Invalid image binary (${buf.length} bytes) from ${url}`);
    }
    return buf;
  }
  throw new Error(`Exceeded download retries for ${url}`);
}

async function queryBatchMetadata(items) {
  const titles = items.map((item) => item.title).join('|');
  const apiUrl =
    'https://commons.wikimedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(titles) +
    '&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1280&format=json';

  const data = await fetchJsonWithRetry(apiUrl);
  const pages = Object.values(data.query?.pages || {});
  const byTitle = new Map();

  // Map normalized titles back to original requested titles
  const normMap = new Map();
  for (const n of data.query?.normalized || []) {
    normMap.set(n.to, n.from);
  }

  for (const page of pages) {
    if (page.missing !== undefined) continue;
    const orig = normMap.get(page.title) || page.title;
    byTitle.set(orig, page);
    byTitle.set(page.title, page);
  }
  return byTitle;
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.mkdir(RAW_CACHE_DIR, { recursive: true });

  const batches = [TARGET_IMAGES.slice(0, 8), TARGET_IMAGES.slice(8, 16)];
  const metadataByTitle = new Map();

  for (let i = 0; i < batches.length; i++) {
    const batchMap = await queryBatchMetadata(batches[i]);
    for (const [k, v] of batchMap.entries()) {
      metadataByTitle.set(k, v);
    }
    if (i < batches.length - 1) await sleep(1200);
  }

  const results = [];

  for (let i = 0; i < TARGET_IMAGES.length; i++) {
    const item = TARGET_IMAGES[i];
    const baseName = path.basename(item.slug, path.extname(item.slug));
    const rawDestPath = path.join(RAW_CACHE_DIR, item.slug);
    const webpDestPath = path.join(OUTPUT_DIR, `${baseName}.webp`);
    const thumbDestPath = path.join(OUTPUT_DIR, 'thumbs', `${baseName}.webp`);

    // Check if already downloaded & converted
    try {
      const [existingRaw] = await Promise.all([
        fs.readFile(rawDestPath),
        fs.access(webpDestPath),
        fs.access(thumbDestPath),
      ]);
      if (isValidImageBuffer(existingRaw)) {
        console.log(`[SKIP] ${baseName}.webp already exists`);
        results.push({ slug: `${baseName}.webp`, status: 'cached' });
        continue;
      }
    } catch {
      // Not present yet
    }

    const page = metadataByTitle.get(item.title);
    const ii = page?.imageinfo?.[0];
    if (!ii) {
      throw new Error(`Metadata missing for ${item.title}`);
    }

    const license = ii.extmetadata?.LicenseShortName?.value || 'Unknown';
    const downloadUrl = ii.width > 1900 && ii.thumburl ? ii.thumburl : ii.url;

    console.log(
      `[${i + 1}/${TARGET_IMAGES.length}] Fetching ${item.slug} (${ii.width}x${ii.height}, ${license}) -> ${downloadUrl}`
    );

    const buf = await downloadBufferWithRetry(downloadUrl);
    await fs.writeFile(rawDestPath, buf);
    const optimized = await optimizeSingleImage(buf, baseName);
    results.push({
      slug: optimized.fileName,
      fullBytes: optimized.fullBytes,
      thumbBytes: optimized.thumbBytes,
      width: optimized.width,
      height: optimized.height,
      license,
      descriptionUrl: ii.descriptionurl,
    });

    if (i < TARGET_IMAGES.length - 1) {
      await sleep(1500);
    }
  }

  console.log('\nSummary:');
  console.table(results);
  console.log(`Done! ${results.length}/${TARGET_IMAGES.length} images verified in ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error('Failed:', err);
  process.exit(1);
});
