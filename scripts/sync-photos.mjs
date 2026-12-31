import { existsSync, readdirSync } from 'node:fs';
import { dirname, extname, relative, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const photosDir = resolve(rootDir, 'public', 'photos');

const IMAGE_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.heic',
  '.heif',
  '.tif',
  '.tiff',
]);

async function loadExifr() {
  try {
    const mod = await import('exifr');
    return mod.default ?? mod;
  } catch {
    return null;
  }
}

function collectImageFiles(dirPath) {
  if (!existsSync(dirPath)) {
    return [];
  }

  const entries = readdirSync(dirPath, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.')) {
      continue;
    }

    const fullPath = resolve(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === 'samples') {
        continue;
      }
      files.push(...collectImageFiles(fullPath));
      continue;
    }

    if (entry.isFile() && IMAGE_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
}

function formatShutterSpeed(exposureTime) {
  if (typeof exposureTime !== 'number' || !Number.isFinite(exposureTime) || exposureTime <= 0) {
    return undefined;
  }
  if (exposureTime >= 1) {
    const rounded = Number(exposureTime.toFixed(1));
    return `${rounded}s`;
  }
  const denominator = Math.round(1 / exposureTime);
  return `1/${denominator}s`;
}

function formatAperture(fNumber) {
  if (typeof fNumber !== 'number' || !Number.isFinite(fNumber) || fNumber <= 0) {
    return undefined;
  }
  return `f/${Number(fNumber.toFixed(1))}`;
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
    return dateValue.trim().slice(0, 10);
  }
  return undefined;
}

function slugToTitle(filePath) {
  const name = basename(filePath, extname(filePath));
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function readExifMetadata(exifr, filePath) {
  if (!exifr?.parse) {
    return {};
  }

  try {
    const raw = await exifr.parse(filePath, {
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
      ],
    });

    if (!raw) {
      return {};
    }

    const exif = {
      camera: formatCamera(raw.Make, raw.Model),
      lens: typeof raw.LensModel === 'string' ? raw.LensModel.trim() || undefined : undefined,
      focalLength: formatFocalLength(raw.FocalLengthIn35mmFormat ?? raw.FocalLength),
      aperture: formatAperture(raw.FNumber),
      shutter: formatShutterSpeed(raw.ExposureTime),
      iso: typeof raw.ISO === 'number' ? raw.ISO : undefined,
      date: formatIsoDate(raw.DateTimeOriginal ?? raw.CreateDate),
      width: typeof raw.ExifImageWidth === 'number' ? raw.ExifImageWidth : undefined,
      height: typeof raw.ExifImageHeight === 'number' ? raw.ExifImageHeight : undefined,
    };

    return Object.fromEntries(Object.entries(exif).filter(([, v]) => v !== undefined));
  } catch {
    return {};
  }
}

async function main() {
  const jsonOnly = process.argv.includes('--json');
  const exifr = await loadExifr();
  const files = collectImageFiles(photosDir);

  if (!jsonOnly) {
    console.log(
      `sync-photos: scanned ${relative(rootDir, photosDir)} (excluding samples/) -> ${files.length} image(s) found.`,
    );
    if (!exifr) {
      console.log('sync-photos: exifr not available; continuing without EXIF extraction.');
    }
  }

  const items = [];
  for (const filePath of files) {
    const relFromPhotos = relative(photosDir, filePath).split('\\').join('/');
    const id = relFromPhotos
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase();
    const exif = await readExifMetadata(exifr, filePath);

    items.push({
      id,
      src: `/photos/${relFromPhotos}`,
      title: slugToTitle(filePath),
      ...(Object.keys(exif).length > 0 ? { exif } : {}),
    });
  }

  if (jsonOnly) {
    console.log(JSON.stringify(items, null, 2));
    return;
  }

  console.log('\n// JSON snippet');
  console.log(JSON.stringify(items, null, 2));

  console.log('\n// TypeScript snippet');
  console.log(`export const syncedPhotos = ${JSON.stringify(items, null, 2)} as const;`);
}

main().catch((error) => {
  console.error('sync-photos error:', error);
  process.exit(1);
});
