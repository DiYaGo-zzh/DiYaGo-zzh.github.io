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

const SWIFT_BIN = '/usr/bin/swift';
const SIPS_BIN = '/usr/bin/sips';
const AVCONVERT_BIN = '/usr/bin/avconvert';
const MAX_WEB_IMAGE_DIMENSION = 2200;

// Maps the raw original filenames kept in public/photos/incoming/ to their curated gallery stems
// so `npm run sync:photos` stays idempotent and never creates duplicate IMG_*.jpg files.
const CURATED_INCOMING_STEMS = {
  '1791164836004': 'alpine-01-sunrise-river',
  '1791164836107': 'alpine-02-golden-peaks',
  '1791164836054': 'alpine-03-pasture-peaks',
  '1791164836030': 'alpine-04-lake-reflection',
  '1791164893133': 'alpine-05-lake-portrait',
  'kkimageeditexport-362ae550-093b-47bb-8db6-c1109b2d2cd0': 'astro-orion-nebula-m42',
  'img_0167': 'live-01-jeju-dodu-coast',
  'img_0172': 'live-02-seogwipo-yerae-camp',
  'img_0188': 'live-03-seogwipo-hwangwuji',
  'img_0198': 'live-04-seogwipo-olle7',
  'img_0236': 'live-05-seogwipo-street',
  'img_0246': 'live-06-sagye-black-sand',
  'img_0256': 'live-07-sagye-sea-cliff',
  'img_0260': 'live-08-yongmeori-bay',
  'img_0281': 'live-09-sagye-meadow-sanbangsan',
  'img_0297': 'live-10-songaksan-bay',
  'img_0306': 'live-11-songaksan-cliffs',
  'img_0440': 'live-12-xiamen-tongan-bay',
  '4055': 'luna-01-jeju-coastal-bay',
  '4056': 'luna-02-basalt-surf',
  '4057': 'luna-03-songaksan-trail',
  '4058': 'luna-04-sanbangsan-dome',
  '4059': 'luna-05-sanbangsan-rainbow',
  '4060': 'luna-06-oedolgae-stacks',
  '4061': 'luna-07-hwangwuji-bridge',
  '4062': 'luna-08-oedolgae-waterfall',
  '3970_raw': 'motion-oedolgae-surf',
};

const SWIFT_INSPECT_SCRIPT = `
import Foundation
import ImageIO
import AVFoundation

let stdinData = FileHandle.standardInput.readDataToEndOfFile()
guard let paths = try? JSONSerialization.jsonObject(with: stdinData) as? [String] else {
  print("{}")
  exit(0)
}

var results: [String: [String: Any]] = [:]

for path in paths {
  let url = URL(fileURLWithPath: path)
  let ext = url.pathExtension.lowercased()

  if ["mov", "mp4", "m4v", "webm"].contains(ext) {
    let asset = AVURLAsset(url: url)
    let sem = DispatchSemaphore(value: 0)
    var info: [String: Any] = [:]
    let _ = Task {
      if let track = try? await asset.loadTracks(withMediaType: .video).first {
        if let nat = try? await track.load(.naturalSize),
           let tf = try? await track.load(.preferredTransform) {
          let rect = CGRect(origin: .zero, size: nat).applying(tf)
          info["width"] = Int(round(abs(rect.width)))
          info["height"] = Int(round(abs(rect.height)))
        }
      }
      if let dur = try? await asset.load(.duration) {
        let secs = CMTimeGetSeconds(dur)
        if secs.isFinite && secs > 0 {
          info["duration"] = (secs * 100).rounded() / 100
        }
      }
      sem.signal()
    }
    sem.wait()
    results[path] = info
    continue
  }

  guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
        let props = CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [String: Any] else {
    continue
  }

  var info: [String: Any] = [:]
  var w = props[kCGImagePropertyPixelWidth as String] as? Int ?? 0
  var h = props[kCGImagePropertyPixelHeight as String] as? Int ?? 0
  let ori = props[kCGImagePropertyOrientation as String] as? Int ?? 1
  if [5, 6, 7, 8].contains(ori), w > 0, h > 0 {
    swap(&w, &h)
  }
  if w > 0 { info["width"] = w }
  if h > 0 { info["height"] = h }
  info["orientation"] = ori

  if let tiff = props[kCGImagePropertyTIFFDictionary as String] as? [String: Any] {
    if let make = tiff[kCGImagePropertyTIFFMake as String] as? String { info["make"] = make }
    if let model = tiff[kCGImagePropertyTIFFModel as String] as? String { info["model"] = model }
    if let dt = tiff[kCGImagePropertyTIFFDateTime as String] as? String { info["tiffDate"] = dt }
  }

  if let exif = props[kCGImagePropertyExifDictionary as String] as? [String: Any] {
    if let lens = exif[kCGImagePropertyExifLensModel as String] as? String { info["lens"] = lens }
    if let fl35 = exif[kCGImagePropertyExifFocalLenIn35mmFilm as String] as? Double {
      info["focalLength35"] = fl35
    }
    if let fl = exif[kCGImagePropertyExifFocalLength as String] as? Double {
      info["focalLength"] = fl
    }
    if let fnum = exif[kCGImagePropertyExifFNumber as String] as? Double {
      info["fNumber"] = fnum
    }
    if let exp = exif[kCGImagePropertyExifExposureTime as String] as? Double {
      info["exposureTime"] = exp
    }
    if let isoArr = exif[kCGImagePropertyExifISOSpeedRatings as String] as? [Int], let first = isoArr.first {
      info["iso"] = first
    }
    if let dto = exif[kCGImagePropertyExifDateTimeOriginal as String] as? String {
      info["dateTimeOriginal"] = dto
    }
    if let dtd = exif[kCGImagePropertyExifDateTimeDigitized as String] as? String {
      info["dateTimeDigitized"] = dtd
    }
  }

  if let gps = props[kCGImagePropertyGPSDictionary as String] as? [String: Any],
     var lat = gps[kCGImagePropertyGPSLatitude as String] as? Double,
     var lon = gps[kCGImagePropertyGPSLongitude as String] as? Double {
    let latRef = (gps[kCGImagePropertyGPSLatitudeRef as String] as? String ?? "N").uppercased()
    let lonRef = (gps[kCGImagePropertyGPSLongitudeRef as String] as? String ?? "E").uppercased()
    if latRef == "S" && lat > 0 { lat = -lat }
    if lonRef == "W" && lon > 0 { lon = -lon }
    info["lat"] = lat
    info["lon"] = lon
  }

  results[path] = info
}

if let data = try? JSONSerialization.data(withJSONObject: results),
   let text = String(data: data, encoding: .utf8) {
  print(text)
} else {
  print("{}")
}
`;

const SWIFT_CONVERT_IMAGE_SCRIPT = `
import Foundation
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 4, let maxDim = Int(args[3]) else {
  fputs("usage: swift-convert <in> <out> <maxDim>\\n", stderr)
  exit(1)
}

let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])

guard let src = CGImageSourceCreateWithURL(inURL as CFURL, nil) else {
  fputs("Cannot read input image\\n", stderr)
  exit(1)
}

let opts: [CFString: Any] = [
  kCGImageSourceCreateThumbnailFromImageAlways: true,
  kCGImageSourceCreateThumbnailWithTransform: true,
  kCGImageSourceThumbnailMaxPixelSize: maxDim
]

guard let cgImg = CGImageSourceCreateThumbnailAtIndex(src, 0, opts as CFDictionary) else {
  fputs("Cannot render upright thumbnail\\n", stderr)
  exit(1)
}

guard let dst = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.jpeg.identifier as CFString, 1, nil) else {
  fputs("Cannot open destination jpeg\\n", stderr)
  exit(1)
}

var props = (CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [CFString: Any]) ?? [:]
props[kCGImagePropertyOrientation] = 1
if var tiff = props[kCGImagePropertyTIFFDictionary as String as CFString] as? [CFString: Any] {
  tiff[kCGImagePropertyTIFFOrientation] = 1
  props[kCGImagePropertyTIFFDictionary] = tiff
}
props[kCGImageDestinationLossyCompressionQuality] = 0.85

CGImageDestinationAddImage(dst, cgImg, props as CFDictionary)
if !CGImageDestinationFinalize(dst) {
  fputs("Failed to write destination jpeg\\n", stderr)
  exit(1)
}
`;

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
  if (
    /(coast|sea|ocean|bay|beach|harbor|harbour|shore|cliff|surf|wave|sagye|songaksan|yongmeori|hwangwuji|oedolgae|dodu|tongan)/.test(
      lower,
    )
  ) {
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

function inspectWithSwift(filePaths) {
  if (filePaths.length === 0 || !existsSync(SWIFT_BIN)) {
    return {};
  }
  try {
    const out = execFileSync(SWIFT_BIN, ['-e', SWIFT_INSPECT_SCRIPT], {
      input: JSON.stringify(filePaths),
      encoding: 'utf8',
      maxBuffer: 10 * 1024 * 1024,
    });
    return JSON.parse(out.trim() || '{}');
  } catch {
    return {};
  }
}

function normalizeSwiftMetadata(raw) {
  if (!raw || typeof raw !== 'object') {
    return {};
  }

  const exifEntries = {
    camera: formatCamera(raw.make, raw.model),
    lens: typeof raw.lens === 'string' ? raw.lens.trim() || undefined : undefined,
    focalLength: formatFocalLength(raw.focalLength35 ?? raw.focalLength),
    aperture: formatAperture(raw.fNumber),
    shutter: formatShutterSpeed(raw.exposureTime),
    iso: typeof raw.iso === 'number' && Number.isFinite(raw.iso) ? `ISO ${raw.iso}` : undefined,
  };

  const cleanExif = Object.fromEntries(
    Object.entries(exifEntries).filter(([, value]) => value !== undefined),
  );

  const date = formatIsoDate(raw.dateTimeOriginal ?? raw.dateTimeDigitized ?? raw.tiffDate);
  const coordinates =
    typeof raw.lat === 'number' &&
    typeof raw.lon === 'number' &&
    Number.isFinite(raw.lat) &&
    Number.isFinite(raw.lon)
      ? {
          lat: Number(raw.lat.toFixed(6)),
          lon: Number(raw.lon.toFixed(6)),
        }
      : undefined;

  return {
    ...(typeof raw.width === 'number' && raw.width > 0 ? { width: raw.width } : {}),
    ...(typeof raw.height === 'number' && raw.height > 0 ? { height: raw.height } : {}),
    ...(typeof raw.duration === 'number' && raw.duration > 0 ? { duration: raw.duration } : {}),
    ...(Object.keys(cleanExif).length > 0 ? { exif: cleanExif } : {}),
    ...(date ? { date } : {}),
    ...(coordinates ? { coordinates } : {}),
  };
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

function convertImageToWebJpeg(sourcePath, destPath, maxDim = MAX_WEB_IMAGE_DIMENSION) {
  mkdirSync(dirname(destPath), { recursive: true });
  if (existsSync(SWIFT_BIN)) {
    execFileSync(SWIFT_BIN, ['-e', SWIFT_CONVERT_IMAGE_SCRIPT, sourcePath, destPath, String(maxDim)], {
      stdio: 'pipe',
    });
    return 'swift-imageio';
  }

  if (existsSync(SIPS_BIN)) {
    execFileSync(
      SIPS_BIN,
      [
        '-Z',
        String(maxDim),
        '-s',
        'format',
        'jpeg',
        '-s',
        'formatOptions',
        '85',
        sourcePath,
        '--out',
        destPath,
      ],
      { stdio: 'pipe' },
    );
    return 'sips';
  }

  try {
    execFileSync(
      'magick',
      [sourcePath, '-auto-orient', '-resize', `${maxDim}x${maxDim}>`, '-quality', '85', destPath],
      { stdio: 'pipe' },
    );
    return 'magick';
  } catch {
    execFileSync('ffmpeg', ['-y', '-i', sourcePath, '-q:v', '2', destPath], { stdio: 'pipe' });
    return 'ffmpeg';
  }
}

function convertVideoToMp4(sourcePath, destPath) {
  mkdirSync(dirname(destPath), { recursive: true });
  if (existsSync(AVCONVERT_BIN)) {
    execFileSync(
      AVCONVERT_BIN,
      [
        '--preset',
        'Preset1280x720',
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

  const ext = extname(sourcePath).toLowerCase();
  if (ext === '.mp4') {
    copyFileSync(sourcePath, destPath);
    return 'copy';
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

async function readExifAndGpsFallback(exifr, filePath) {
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
          iso: typeof raw.ISO === 'number' && Number.isFinite(raw.ISO) ? `ISO ${raw.ISO}` : undefined,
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

    let width = raw && typeof raw.ExifImageWidth === 'number' ? raw.ExifImageWidth : undefined;
    let height = raw && typeof raw.ExifImageHeight === 'number' ? raw.ExifImageHeight : undefined;
    if (
      width &&
      height &&
      raw &&
      typeof raw.Orientation === 'number' &&
      [5, 6, 7, 8].includes(raw.Orientation)
    ) {
      [width, height] = [height, width];
    }

    return {
      ...(Object.keys(cleanExif).length > 0 ? { exif: cleanExif } : {}),
      ...(date ? { date } : {}),
      ...(coordinates ? { coordinates } : {}),
      ...(width && height ? { width, height } : {}),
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

async function readMetadata(swiftMap, exifr, filePath) {
  if (swiftMap[filePath]) {
    return normalizeSwiftMetadata(swiftMap[filePath]);
  }
  return readExifAndGpsFallback(exifr, filePath);
}

async function processIncomingSources({ exifr, force, quiet, processIncoming }) {
  const incomingFiles = processIncoming ? collectFiles(incomingDir) : [];
  const rootLooseFiles = collectFiles(photosDir, {
    excludedTopDirs: new Set(['samples', 'gallery', 'incoming']),
  });

  const groups = [
    ...groupIncomingPairs(incomingFiles, incomingDir),
    ...groupIncomingPairs(rootLooseFiles, photosDir),
  ];

  const allIncomingPaths = groups.flatMap((group) =>
    [group.stillPath, group.videoPath].filter(Boolean),
  );
  const swiftIncomingMap = inspectWithSwift(allIncomingPaths);

  const preservedMetaBySrc = new Map();
  let convertedImages = 0;
  let convertedVideos = 0;

  for (const group of groups) {
    const mappedStem = CURATED_INCOMING_STEMS[group.stem.toLowerCase()] ?? group.stem;

    if (!group.stillPath) {
      if (group.videoPath && CURATED_INCOMING_STEMS[group.stem.toLowerCase()]) {
        const destVideoPath = resolve(galleryDir, group.relDir, `${mappedStem}.mp4`);
        if (needsRebuild(group.videoPath, destVideoPath, force)) {
          const tool = convertVideoToMp4(group.videoPath, destVideoPath);
          convertedVideos += 1;
          if (!quiet) {
            console.log(
              `sync-photos: converted motion video ${relative(rootDir, group.videoPath)} -> ${relative(rootDir, destVideoPath)} (${tool})`,
            );
          }
        }
        continue;
      }
      if (!quiet && group.videoPath) {
        console.warn(
          `sync-photos: standalone video in incoming (${relative(rootDir, group.videoPath)}) — pair a poster image or convert manually.`,
        );
      }
      continue;
    }

    const stillExt = extname(group.stillPath).toLowerCase();
    const isConvertible = CONVERTIBLE_IMAGE_EXTENSIONS.has(stillExt);
    const destImageExt = isConvertible || stillExt === '.jpg' || stillExt === '.jpeg' ? '.jpg' : stillExt;
    const destImagePath = resolve(galleryDir, group.relDir, `${mappedStem}${destImageExt}`);
    const maxDim = mappedStem === 'astro-orion-nebula-m42' ? 2400 : MAX_WEB_IMAGE_DIMENSION;
    const webSrc = `/photos/gallery/${relative(galleryDir, destImagePath).split('\\').join('/')}`;

    // Read EXIF + GPS from unmodified original BEFORE converting HEIC/HEIF
    const meta = await readMetadata(swiftIncomingMap, exifr, group.stillPath);
    preservedMetaBySrc.set(webSrc, meta);

    if (needsRebuild(group.stillPath, destImagePath, force)) {
      const needsResizeOrConvert =
        isConvertible ||
        ((meta.width ?? 0) > maxDim || (meta.height ?? 0) > maxDim);

      if (needsResizeOrConvert || stillExt === '.jpg' || stillExt === '.jpeg') {
        const tool = convertImageToWebJpeg(group.stillPath, destImagePath, maxDim);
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
      const destVideoPath = resolve(galleryDir, group.relDir, `${mappedStem}.mp4`);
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

  const swiftGalleryMap = inspectWithSwift(images);
  const items = [];

  for (const imagePath of images) {
    const relFromGallery = relative(galleryDir, imagePath).split('\\').join('/');
    const stemKey = relFromGallery.replace(/\.[^.]+$/, '').toLowerCase();
    const src = `/photos/gallery/${relFromGallery}`;
    const liveVideoSrc = videoByStem.get(stemKey);

    const galleryMeta = await readMetadata(swiftGalleryMap, exifr, imagePath);
    const preservedMeta = preservedMetaBySrc.get(src);
    const meta = preservedMeta ?? galleryMeta;
    const measured = measureDimensionsWithSips(imagePath);

    const width = galleryMeta.width ?? measured?.width ?? meta.width ?? 1200;
    const height = galleryMeta.height ?? measured?.height ?? meta.height ?? 800;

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
  const processIncoming = !process.argv.includes('--gallery-only');
  const exifr = await loadExifr();

  const { preservedMetaBySrc, convertedImages, convertedVideos, incomingGroupCount } =
    await processIncomingSources({
      exifr,
      force,
      quiet: jsonOnly,
      processIncoming,
    });

  const items = await buildGalleryItems({ exifr, preservedMetaBySrc });

  if (!jsonOnly) {
    console.log(
      `sync-photos: incoming=${incomingGroupCount} group(s) (converted ${convertedImages} image(s), ${convertedVideos} Live Photo video(s)); gallery=${items.length} image(s).`,
    );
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
