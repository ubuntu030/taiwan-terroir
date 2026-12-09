import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_INDIGENOUS_DIR = path.join(ROOT_DIR, 'public', 'images', 'indigenous');
const THUMBS_DIR = path.join(PUBLIC_INDIGENOUS_DIR, 'thumbs');
const CACHE_RAW_DIR = path.join(__dirname, '.cache', 'indigenous-raw');
const ASSETS_DIR = path.join(ROOT_DIR, 'src', 'assets');
const GRAIN_OUTPUT_PATH = path.join(ASSETS_DIR, 'paper-grain.webp');

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);

/**
 * Deterministic xorshift32 PRNG for reproducible paper grain texture.
 */
function createPrng(seed = 0x5f3759df) {
  let state = seed >>> 0;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0xffffffff;
  };
}

async function generatePaperGrainTexture() {
  const width = 64;
  const height = 64;
  const channels = 4;
  const buffer = Buffer.alloc(width * height * channels);
  const nextRand = createPrng(20261209);

  for (let i = 0; i < width * height; i++) {
    const offset = i * channels;
    // Neutral mid-gray pixels with randomized alpha reproduce monochrome grain over any theme canvas
    buffer[offset] = 128;
    buffer[offset + 1] = 128;
    buffer[offset + 2] = 128;
    buffer[offset + 3] = Math.floor(nextRand() * 256);
  }

  await fs.mkdir(ASSETS_DIR, { recursive: true });
  const info = await sharp(buffer, {
    raw: { width, height, channels },
  })
    .webp({ lossless: true, effort: 6 })
    .toFile(GRAIN_OUTPUT_PATH);

  console.log(`[GRAIN] Generated ${GRAIN_OUTPUT_PATH} (${info.width}x${info.height}, ${info.size} bytes)`);
}

export async function optimizeSingleImage(inputBufferOrPath, baseName) {
  await fs.mkdir(PUBLIC_INDIGENOUS_DIR, { recursive: true });
  await fs.mkdir(THUMBS_DIR, { recursive: true });

  const fullPath = path.join(PUBLIC_INDIGENOUS_DIR, `${baseName}.webp`);
  const thumbPath = path.join(THUMBS_DIR, `${baseName}.webp`);

  const fullInfo = await sharp(inputBufferOrPath)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 84, effort: 6 })
    .toFile(fullPath);

  const thumbInfo = await sharp(inputBufferOrPath)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(thumbPath);

  return {
    baseName,
    fileName: `${baseName}.webp`,
    width: fullInfo.width,
    height: fullInfo.height,
    fullBytes: fullInfo.size,
    thumbWidth: thumbInfo.width,
    thumbHeight: thumbInfo.height,
    thumbBytes: thumbInfo.size,
  };
}

async function main() {
  await fs.mkdir(PUBLIC_INDIGENOUS_DIR, { recursive: true });
  await fs.mkdir(THUMBS_DIR, { recursive: true });
  await fs.mkdir(CACHE_RAW_DIR, { recursive: true });

  const publicEntries = await fs.readdir(PUBLIC_INDIGENOUS_DIR, { withFileTypes: true });
  for (const entry of publicEntries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXTENSIONS.has(ext)) continue;

    const srcPath = path.join(PUBLIC_INDIGENOUS_DIR, entry.name);
    const cachePath = path.join(CACHE_RAW_DIR, entry.name);
    try {
      await fs.access(cachePath);
    } catch {
      await fs.copyFile(srcPath, cachePath);
    }
    await fs.unlink(srcPath);
  }

  const cachedEntries = await fs.readdir(CACHE_RAW_DIR, { withFileTypes: true });
  const rawFiles = cachedEntries
    .filter((e) => e.isFile() && IMAGE_EXTENSIONS.has(path.extname(e.name).toLowerCase()))
    .map((e) => e.name)
    .sort();

  if (rawFiles.length === 0) {
    throw new Error(`No raw images found in ${CACHE_RAW_DIR} or ${PUBLIC_INDIGENOUS_DIR}`);
  }

  const results = [];
  let totalFullBytes = 0;
  let totalThumbBytes = 0;

  for (const file of rawFiles) {
    const baseName = path.basename(file, path.extname(file));
    const rawPath = path.join(CACHE_RAW_DIR, file);
    const meta = await optimizeSingleImage(rawPath, baseName);
    results.push(meta);
    totalFullBytes += meta.fullBytes;
    totalThumbBytes += meta.thumbBytes;
  }

  await generatePaperGrainTexture();

  console.log('\nOptimized Archival Images:');
  console.table(results);
  console.log(
    `Total full WebP: ${(totalFullBytes / 1024).toFixed(1)} KB | Total thumbs WebP: ${(totalThumbBytes / 1024).toFixed(1)} KB | Combined: ${((totalFullBytes + totalThumbBytes) / 1024).toFixed(1)} KB`
  );
  console.log('\nJSON_META_START');
  console.log(JSON.stringify(results, null, 2));
  console.log('JSON_META_END');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('Image optimization failed:', err);
    process.exit(1);
  });
}
