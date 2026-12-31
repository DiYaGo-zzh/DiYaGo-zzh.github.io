import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
} from 'node:fs';
import { readFile } from 'node:fs/promises';
import {
  basename,
  dirname,
  extname,
  join,
  relative,
  resolve,
} from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const photosDir = resolve(rootDir, 'public', 'photos');
const incomingDir = resolve(photosDir, 'incoming');
const galleryDir = resolve(photosDir, 'gallery');

const WEB_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const CONVERTIBLE_IMAGE_EXTENSIONS = new Set(['.heic', '.heif', '.tif', '.tiff']);
const ALL_IMAGE_EXTENSIONS = new Set([
  ...WEB_IMAGE_EXTENSIONS,
  ...CONVERTIBLE_IMAGE_EXTENSIONS,
]);
const VIDEO_EXTENSIONS = new Set(['.mov', '.mp4', '.m4v']);

const SIPS_BIN = '/usr/bin/sips';
const AVCONVERT_BIN = '/usr/bin/avconvert';

async function loadExifr() {
  try {
    const mod = await import('exifr');
    return mod.default ?? mod;
  } catch {
    return null;
  }
}

function collectFiles(dirPath, { excludedTopDirs = new Set() } = {}) {
  if (!existsSync(dirPath)) {
    return [];
  }

  const files = [];

  function walk(currentDir, depth) {
    const entries = readdirSync(currentDir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name),
    );

    for (const entry of entries) {
      if (entry.name.startsWith('.')) {
        continue;
      }

      if (entry.isDirectory()) {
        if (depth === 0 && excludedTopDirs.has(entry.name)) {
          continue;
        }
        walk(resolve(currentDir, entry.name), depth + 1);
        continue;
      }

      if (entry.isFile()) {
        files.push(resolve(currentDir, entry.name));
      }
    }
  }

  walk(dirPath, 0);
  return files;
}

function formatShutterSpeed(exposureTime) {
  if (typeof exposureTime !== 'number' || !Number.isFinite(exposureTime) || exposureTime <= 0) {
    return undefined;
  }
  if (exposureTime >= 1) {
    return `${Number(exposureTime.toFixed(1))}s`;
  }
  return `1/${Math.round(1 / exposureTime)}s`;
}

function formatAperture(fNumber) {
  if (typeof fNumber !== 'number' || !Number.isFinite(fNumber) || fNumber <= 0) {
    return undefined;
  }
  const rounded = Number(fNumber.toFixed(1));
  return `f/${Number.isInteger(rounded) ? rounded.toFixed(1) : rounded}`;
}

function formatFocalLength(focalLength) {
  if (typeof focalLength !== 'number' || !Number.isFinite(focalLength) || focalLength <= 0) {
    return undefined;
  }
  return `${Math.round(focalLength)}mm`;
}

function formatCamera(make, model) {
  const cleanMake = typeof make === 'string' ? make.trim() : '';
  const cleanModel = typeof model === 'string' ? model.trim() : '';
  if (!cleanMake && !cleanModel) {
    return undefined;
  }
  if (cleanMake && cleanModel && cleanModel.toLowerCase().startsWith(cleanMake.toLowerCase())) {
    return cleanModel;
  }
  return [cleanMake, cleanModel].filter(Boolean).join(' ');
}

function formatIsoDate(dateValue) {
  if (dateValue instanceof Date && !Number.isNaN(dateValue.getTime())) {
    return dateValue.toISOString().slice(0, 10);
  }
  if (typeof dateValue === 'string' && dateValue.trim()) {
    const normalized = dateValue.trim().replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3');
    return normalized.slice(0, 10);
  }
  return undefined;
}

function slugToTitle(filePath) {
  const stem = basename(filePath, extname(filePath)).replace(/^\d+[-_]+/, '');
  const words = stem.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!words) {
    return 'Untitled Frame';
  }
  return words.replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
}

function inferCategory(filePath) {
  const lower = filePath.toLowerCase();
  if (/(night[-_\s]?market|market|street|city|urban|town|seogwipo|alley|neon)/.test(lower)) {
    return 'urban';
  }
  if (/(orion|nebula|star|milky|astro|night)/.test(lower)) {
    return 'night';
  }
  if (/(coast|sea|ocean|bay|beach|harbor|harbour|shore|cliff|surf|wave)/.test(lower)) {
    return 'coast';
  }
  return 'mountain';
}

function needsRebuild(sourcePath, targetPath, force) {
  if (force || !existsSync(targetPath)) {
    return true;
  }
  return statSync(sourcePath).mtimeMs > statSync(targetPath).mtimeMs;
}

function measureDimensionsWithSips(filePath) {
  if (!existsSync(SIPS_BIN)) {
    return null;
  }
  try {
    const out = execFileSync(SIPS_BIN, ['-g', 'pixelWidth', '-g', 'pixelHeight', filePath], {
      encoding: 'utf8',
    });
    const widthMatch = out.match(/pixelWidth:\s*(\d+)/);
    const heightMatch = out.match(/pixelHeight:\s*(\d+)/);
    if (!widthMatch || !heightMatch) {
      return null;
    }
    const width = Number(widthMatch[1]);
    const height = Number(heightMatch[1]);
    if (width > 0 && height > 0) {
      return { width, height };
    }
    return null;
  } catch {
    return null;
  }
}

function convertImageToJpeg(sourcePath, destPath) {
  mkdirSync(dirname(destPath), { recursive: true });
  if (existsSync(SIPS_BIN)) {
    execFileSync(
      SIPS_BIN,
      ['-s', 'format', 'jpeg', '-s', 'formatOptions', '90', sourcePath, '--out', destPath],
      { stdio: 'pipe' },
    );
    return 'sips';
  }

  try {
    execFileSync('magick', [sourcePath, '-quality', '90', destPath], { stdio: 'pipe' });
    return 'magick';
  } catch {
    execFileSync('ffmpeg', ['-y', '-i', sourcePath, '-q:v', '2', destPath], { stdio: 'pipe' });
    return 'ffmpeg';
  }
}

function convertVideoToMp4(sourcePath, destPath) {
  mkdirSync(dirname(destPath), { recursive: true });
  const ext = extname(sourcePath).toLowerCase();
  if (ext === '.mp4') {
    copyFileSync(sourcePath, destPath);
    return 'copy';
  }

  if (existsSync(AVCONVERT_BIN)) {
    execFileSync(
      AVCONVERT_BIN,
      [
        '--preset',
        'Preset1920x1080',
        '--source',
        sourcePath,
        '--output',
        destPath,
        '--replace',
      ],
      { stdio: 'pipe' },
    );
    return 'avconvert';
  }

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      sourcePath,
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      '-an',
      destPath,
    ],
    { stdio: 'pipe' },
  );
  return 'ffmpeg';
}

async function readExifAndGps(exifr, filePath) {
  if (!exifr?.parse) {
    return {};
  }

  try {
    const buffer = await readFile(filePath);
    const [raw, gps] = await Promise.all([
      exifr
        .parse(buffer, {
          pick: [
            'Make',
            'Model',
            'LensModel',
            'FocalLength',
            'FocalLengthIn35mmFormat',
            'FNumber',
            'ExposureTime',
            'ISO',
            'DateTimeOriginal',
            'CreateDate',
            'ExifImageWidth',
            'ExifImageHeight',
            'Orientation',
          ],
        })
        .catch(() => null),
      typeof exifr.gps === 'function' ? exifr.gps(buffer).catch(() => null) : Promise.resolve(null),
    ]);

    const exifEntries = raw
      ? {
          camera: formatCamera(raw.Make, raw.Model),
          lens: typeof raw.LensModel === 'string' ? raw.LensModel.trim() || undefined : undefined,
          focalLength: formatFocalLength(raw.FocalLengthIn35mmFormat ?? raw.FocalLength),
          aperture: formatAperture(raw.FNumber),
          shutter: formatShutterSpeed(raw.ExposureTime),
          iso: typeof raw.ISO === 'number' && Number.isFinite(raw.ISO) ? String(raw.ISO) : undefined,
        }
      : {};

    const cleanExif = Object.fromEntries(
      Object.entries(exifEntries).filter(([, value]) => value !== undefined),
    );

    const date = raw ? formatIsoDate(raw.DateTimeOriginal ?? raw.CreateDate) : undefined;

    const coordinates =
      gps &&
      typeof gps.latitude === 'number' &&
      typeof gps.longitude === 'number' &&
      Number.isFinite(gps.latitude) &&
      Number.isFinite(gps.longitude)
        ? {
            lat: Number(gps.latitude.toFixed(6)),
            lon: Number(gps.longitude.toFixed(6)),
          }
        : undefined;

    const exifWidth = raw && typeof raw.ExifImageWidth === 'number' ? raw.ExifImageWidth : undefined;
    const exifHeight =
      raw && typeof raw.ExifImageHeight === 'number' ? raw.ExifImageHeight : undefined;
    const rotated =
      raw && typeof raw.Orientation === 'number' && [5, 6, 7, 8].includes(raw.Orientation);

    return {
      ...(Object.keys(cleanExif).length > 0 ? { exif: cleanExif } : {}),
      ...(date ? { date } : {}),
      ...(coordinates ? { coordinates } : {}),
      ...(exifWidth && exifHeight ? { exifWidth, exifHeight } : {}),
      ...(rotated ? { rotated: true } : {}),
    };
  } catch {
    return {};
  }
}

function groupIncomingPairs(filePaths, baseDir) {
  const groups = new Map();

  for (const filePath of filePaths) {
    const ext = extname(filePath).toLowerCase();
    const isImage = ALL_IMAGE_EXTENSIONS.has(ext);
    const isVideo = VIDEO_EXTENSIONS.has(ext);
    if (!isImage && !isVideo) {
      continue;
    }

    const relDir = relative(baseDir, dirname(filePath));
    const stem = basename(filePath, extname(filePath));
    const groupKey = join(relDir, stem.toLowerCase());

    const existing = groups.get(groupKey) ?? {
      relDir: relDir === '.' ? '' : relDir,
      stem,
      stillPath: null,
      videoPath: null,
    };

    if (isImage) {
      existing.stillPath = filePath;
      existing.stem = stem;
    } else if (isVideo) {
      existing.videoPath = filePath;
    }

    groups.set(groupKey, existing);
  }

  return [...groups.values()];
}

async function processIncomingSources({ exifr, force, quiet }) {
  const incomingFiles = collectFiles(incomingDir);
  const rootLooseFiles = collectFiles(photosDir, {
    excludedTopDirs: new Set(['samples', 'gallery', 'incoming']),
  });

  const groups = [
    ...groupIncomingPairs(incomingFiles, incomingDir),
    ...groupIncomingPairs(rootLooseFiles, photosDir),
  ];

  const preservedMetaBySrc = new Map();
  let convertedImages = 0;
  let convertedVideos = 0;

  for (const group of groups) {
    if (!group.stillPath) {
      if (!quiet && group.videoPath) {
        console.warn(
          `sync-photos: skipping unpaired video ${relative(rootDir, group.videoPath)} (no matching still image).`,
        );
      }
      continue;
    }

    const stillExt = extname(group.stillPath).toLowerCase();
    const isConvertible = CONVERTIBLE_IMAGE_EXTENSIONS.has(stillExt);
    const destImageExt = isConvertible ? '.jpg' : stillExt;
    const destImagePath = resolve(galleryDir, group.relDir, `${group.stem}${destImageExt}`);
    const webSrc = `/photos/gallery/${relative(galleryDir, destImagePath).split('\\').join('/')}`;

    // Read EXIF + GPS from unmodified original BEFORE converting HEIC/HEIF
    const meta = await readExifAndGps(exifr, group.stillPath);
    preservedMetaBySrc.set(webSrc, meta);

    if (needsRebuild(group.stillPath, destImagePath, force)) {
      if (isConvertible) {
        const tool = convertImageToJpeg(group.stillPath, destImagePath);
        convertedImages += 1;
        if (!quiet) {
          console.log(
            `sync-photos: converted ${relative(rootDir, group.stillPath)} -> ${relative(rootDir, destImagePath)} (${tool})`,
          );
        }
      } else {
        mkdirSync(dirname(destImagePath), { recursive: true });
        copyFileSync(group.stillPath, destImagePath);
        convertedImages += 1;
        if (!quiet) {
          console.log(
            `sync-photos: copied ${relative(rootDir, group.stillPath)} -> ${relative(rootDir, destImagePath)}`,
          );
        }
      }
    }

    if (group.videoPath) {
      const destVideoPath = resolve(galleryDir, group.relDir, `${group.stem}.mp4`);
      if (needsRebuild(group.videoPath, destVideoPath, force)) {
        try {
          const tool = convertVideoToMp4(group.videoPath, destVideoPath);
          convertedVideos += 1;
          if (!quiet) {
            console.log(
              `sync-photos: paired Live Photo ${relative(rootDir, group.videoPath)} -> ${relative(rootDir, destVideoPath)} (${tool})`,
            );
          }
        } catch (error) {
          console.warn(
            `sync-photos: failed to convert Live Photo video ${relative(rootDir, group.videoPath)}: ${error.message}`,
          );
        }
      }
    }
  }

  return { preservedMetaBySrc, convertedImages, convertedVideos, incomingGroupCount: groups.length };
}

async function buildGalleryItems({ exifr, preservedMetaBySrc }) {
  const galleryFiles = collectFiles(galleryDir);
  const videoByStem = new Map();
  const images = [];

  for (const filePath of galleryFiles) {
    const ext = extname(filePath).toLowerCase();
    const relFromGallery = relative(galleryDir, filePath).split('\\').join('/');
    const stemKey = relFromGallery.replace(/\.[^.]+$/, '').toLowerCase();

    if (ext === '.mp4' || ext === '.webm') {
      videoByStem.set(stemKey, `/photos/gallery/${relFromGallery}`);
    } else if (WEB_IMAGE_EXTENSIONS.has(ext)) {
      images.push(filePath);
    }
  }

  const items = [];
  for (const imagePath of images) {
    const relFromGallery = relative(galleryDir, imagePath).split('\\').join('/');
    const stemKey = relFromGallery.replace(/\.[^.]+$/, '').toLowerCase();
    const src = `/photos/gallery/${relFromGallery}`;
    const liveVideoSrc = videoByStem.get(stemKey);

    const preservedMeta = preservedMetaBySrc.get(src);
    const galleryMeta = await readExifAndGps(exifr, imagePath);
    const meta = preservedMeta ?? galleryMeta;
    const measured = measureDimensionsWithSips(imagePath);

    let width = measured?.width ?? meta.exifWidth ?? 1200;
    let height = measured?.height ?? meta.exifHeight ?? 800;
    if (galleryMeta.rotated) {
      [width, height] = [height, width];
    }

    const id = relFromGallery
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase();

    const title = slugToTitle(imagePath);

    const item = {
      id,
      src,
      ...(liveVideoSrc ? { liveVideoSrc } : {}),
      width,
      height,
      category: inferCategory(relFromGallery),
      title: {
        en: title,
        zh: title,
      },
      location: {
        en: 'Location TBD',
        zh: '拍摄地点待补充',
      },
      ...(meta.date ? { date: meta.date } : {}),
      ...(meta.coordinates ? { coordinates: meta.coordinates } : {}),
      story: {
        en: 'Add a short field note or story for this photograph.',
        zh: '可在此补充这张照片的拍摄故事与现场记录。',
      },
      ...(meta.exif ? { exif: meta.exif } : {}),
    };

    items.push(item);
  }

  return items;
}

async function main() {
  const jsonOnly = process.argv.includes('--json');
  const force = process.argv.includes('--force');
  const exifr = await loadExifr();

  const { preservedMetaBySrc, convertedImages, convertedVideos, incomingGroupCount } =
    await processIncomingSources({ exifr, force, quiet: jsonOnly });

  const items = await buildGalleryItems({ exifr, preservedMetaBySrc });

  if (!jsonOnly) {
    console.log(
      `sync-photos: incoming=${incomingGroupCount} group(s) (converted ${convertedImages} image(s), ${convertedVideos} Live Photo video(s)); gallery=${items.length} image(s).`,
    );
    if (!exifr) {
      console.log('sync-photos: exifr not available; continuing without EXIF/GPS extraction.');
    }
  }

  if (jsonOnly) {
    console.log(JSON.stringify(items, null, 2));
    return;
  }

  console.log('\n// JSON snippet');
  console.log(JSON.stringify(items, null, 2));

  console.log('\n// TypeScript PhotoItem[] snippet');
  console.log(`export const syncedPhotos = ${JSON.stringify(items, null, 2)};`);
}

main().catch((error) => {
  console.error('sync-photos error:', error);
  process.exit(1);
});
