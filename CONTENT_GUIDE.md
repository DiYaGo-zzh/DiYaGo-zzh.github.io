# Content & Photography Maintenance Guide / 内容与摄影维护指南

This guide explains how to update academic records, personal essays, landscape photos, iPhone Live Photos, and EXIF/GPS metadata without touching UI components.

本指南说明如何在不修改 UI 组件代码的情况下，更新学术信息、个人随笔、风景摄影作品、iPhone 实况照片（Live Photo）以及拍摄参数与 GPS 定位。

---

## 1. Quick Reference / 速查表

| Content / 内容 | File / 文件 | Main Exports / 核心导出 |
| :--- | :--- | :--- |
| Academic bio, news, honors, papers, education / 学术资料、动态、荣誉、论文、经历 | `src/data/academic.ts` | `ACADEMIC_PROFILE`, `RESEARCH_INTERESTS`, `RECENT_NEWS`, `HONORS`, `PUBLICATIONS`, `EDUCATION` |
| Personal hero, hobbies, field notes / 个人空间简介、爱好、摄影随笔 | `src/data/personal.ts` | `PERSONAL_PROFILE`, `HOBBIES`, `FIELD_NOTES` |
| Gallery categories & photo items / 画廊分类与照片列表 | `src/data/gallery.ts` | `GALLERY_CATEGORIES`, `PHOTOS` |
| Interface labels & headings / 界面双语固定文案 | `src/data/i18n.ts` | `UI_COPY` |
| Unmodified Apple Photos drop-in / 原图导入目录 | `public/photos/incoming/` | Place raw `.HEIC`/`.JPG`/`.MOV`/`.mp4` files here (gitignored & excluded from `dist/`) |
| Web-ready gallery assets / 画廊静态资源目录 | `public/photos/gallery/` | Stores converted `.jpg` photos and `.mp4` Live Photo loops |

> **Tip / 提示**：Every bilingual string uses the `LocalizedText` object `{ en: '...', zh: '...' }`. Always fill in both `en` and `zh` so language switching remains seamless.
> 所有双语字段均采用 `{ en: '...', zh: '...' }` 格式，请同时填写中英文。

---

## 2. Editing Academic Data (`src/data/academic.ts`) / 更新学术信息

### Adding Recent News / 新增动态 (`RECENT_NEWS`)

Add a new entry at the top of `RECENT_NEWS` (newest first):

在 `RECENT_NEWS` 数组顶部添加一条记录（按时间倒序排列）：

```ts
{
  id: '2026-new-paper',
  date: '2026-10',
  dateLabel: { en: 'Oct 2026', zh: '2026年10月' },
  tag: { en: 'Paper', zh: '论文' },
  content: {
    en: 'Our paper on ... was accepted by ...',
    zh: '关于 …… 的论文被 …… 录用。',
  },
  // Optional link / 可选链接：
  link: {
    label: { en: 'Paper', zh: '论文' },
    href: 'https://...',
  },
}
```

### Adding Honors & Awards / 新增荣誉奖项 (`HONORS`)

Append or prepend an entry in `HONORS`:

```ts
{
  id: 'national-scholarship-2025',
  year: '2025',
  title: {
    en: 'National Scholarship for Graduate Students',
    zh: '研究生国家奖学金',
  },
  issuer: {
    en: 'Ministry of Education of China',
    zh: '中华人民共和国教育部',
  },
  level: { en: 'National Honor', zh: '国家级荣誉' },
  description: {
    en: 'Optional concise description.',
    zh: '可选简短说明。',
  },
}
```

### Adding Publications / 新增学术论文 (`PUBLICATIONS`)

Add a new `PublicationItem` to `PUBLICATIONS`:

```ts
{
  id: 'your-paper-2026',
  title: 'Paper Title Here',
  authors: [
    { name: 'Zhihong Zheng', isMe: true },
    { name: 'Coauthor Name' },
    { name: 'Hanzi Wang', isCorresponding: true },
  ],
  venue: 'Full Conference or Journal Name',
  venueShort: 'CVPR 2026',
  year: 2026,
  pages: '1-10', // Optional
  doi: '10.xxxx/xxxxxx', // Optional
  doiUrl: 'https://doi.org/...', // Optional
  pdfUrl: 'https://...', // Optional
  codeUrl: 'https://github.com/...', // Optional
  projectUrl: 'https://...', // Optional
  category: 'conference', // 'conference' | 'journal' | 'preprint'
  summary: {
    en: 'One-sentence contribution summary.',
    zh: '一句话总结论文核心贡献。',
  },
  bibtex: `@inproceedings{zheng2026example,
  title={Paper Title Here},
  author={Zheng, Zhihong and ...},
  booktitle={...},
  year={2026}
}`,
}
```

---

## 3. Editing Personal Profile, Hobbies & Field Notes (`src/data/personal.ts`) / 更新个人兴趣与随笔

### Hobbies (`HOBBIES`)

Supported `icon` values in `src/types/site.ts` (mapped to `lucide-react` icons in `HobbiesSection.tsx`):
- `'camera'`
- `'compass'`
- `'film'`
- `'code'`
- `'book'`
- `'coffee'`

### Field Notes (`FIELD_NOTES`)

```ts
{
  id: 'note-field-walk',
  date: '2026-05',
  location: { en: 'Xiamen Coast', zh: '厦门海岸' },
  title: { en: 'Waiting for First Light', zh: '等待第一缕晨光' },
  excerpt: {
    en: 'Short reflection or shooting note...',
    zh: '一段简短的拍摄心得或随笔……',
  },
  tag: { en: 'Field Note', zh: '随笔' },
}
```

---

## 4. Importing Landscape Photos, Live Photos & EXIF/GPS / 导入摄影作品、实况照片与定位信息

Screenshots or chat-compressed copies strip EXIF/GPS metadata and Live Photo motion. To preserve full hardware parameters, GPS coordinates, and Live Photo loops automatically, export unmodified originals from Apple Photos.

微信/聊天转发或普通截图会剥离 EXIF 参数、GPS 经纬度与实况视频。若想完整保留拍摄参数、经纬度定位与实况动图效果，推荐直接从 macOS「照片」应用导出未修改的原件：

### Step 1: Export Unmodified Originals from Apple Photos / 从 Apple Photos 导出未修改原件

1. In macOS **Photos** (`照片`), select the images or Live Photos you want to publish.
2. Choose **File → Export → Export Unmodified Original** (`文件 → 导出 → 导出未修改的原件`).
   - Exporting a Live Photo produces a matching pair with the same filename stem, e.g. `IMG_1234.HEIC` (or `.JPG`) + `IMG_1234.MOV`.
   - Exporting a normal photo (DSLR/mirrorless/Astro/Leica) preserves full EXIF (`Make`, `Model`, `LensModel`, `FocalLength`, `FNumber`, `ExposureTime`, `ISO`, `DateTimeOriginal`) and GPS (`latitude`, `longitude`).
3. Drop the exported files into `public/photos/incoming/` (or create subfolders inside `public/photos/incoming/`).
   - **Tip**: Do **not** place raw files inside `public/photos/samples/` (that folder is ignored).

### Step 2: Run `npm run sync:photos` / 运行自动转换与提取脚本

```bash
npm run sync:photos
```

Useful optional flags / 可选参数：
- `npm run sync:photos -- --force` — re-convert existing images/videos even if destination files already exist.
- `npm run sync:photos -- --json` — print JSON output only.

`scripts/sync-photos.mjs` automatically:
1. Reads **EXIF** (`camera`, `lens`, `focalLength`, `aperture`, `shutter`, `iso`, `date`) and **GPS** (`coordinates: { lat, lon }`) via macOS `swift` + `ImageIO` (with `exifr` fallback) from the unmodified original **before** format conversion.
2. Converts `.heic` / `.heif` / `.tif` / `.tiff` / `.jpg` files to upright web-ready `.jpg` (max 2200px long edge, quality 85) via `ImageIO` / `/usr/bin/sips` (`magick` / `ffmpeg` fallback on non-macOS) inside `public/photos/gallery/`.
3. Auto-pairs same-stem `.mov` / `.mp4` / `.m4v` Live Photo companion videos and converts `.mov`/`.mp4` to browser-playable H.264 `.mp4` via macOS `/usr/bin/avconvert --preset Preset1280x720` (`ffmpeg` fallback on Linux/Windows) inside `public/photos/gallery/`, setting `liveVideoSrc`.
4. Measures exact upright pixel `width` and `height` via `ImageIO` / `sips` so masonry cards reserve the exact aspect ratio without layout shift.
5. Prints ready-to-paste TypeScript `PhotoItem[]` entries.

> **Safe Local Storage / 隐私与仓库体积说明**：`public/photos/incoming/*` (except `.gitkeep`) is already listed in `.gitignore`, and `scripts/postbuild.mjs` automatically deletes `dist/photos/incoming/` after `vite build`. You can safely keep raw `.HEIC`, `.MOV`, and `.mp4` originals inside `public/photos/incoming/` locally—only the lightweight web-optimized `.jpg` and `.mp4` files in `public/photos/gallery/` are committed to Git and deployed to GitHub Pages.

### Step 3: Add or Update Entries in `src/data/gallery.ts` / 写入画廊配置

Paste the generated items (or merge `liveVideoSrc`, `date`, `coordinates`, and `exif` into existing items) in `PHOTOS` inside `src/data/gallery.ts`:

```ts
{
  id: 'jeju-coastal-dusk',
  src: '/photos/gallery/jeju-coastal-dusk.jpg',
  liveVideoSrc: '/photos/gallery/jeju-coastal-dusk.mp4', // Optional: auto-plays Live Photo
  width: 4032,
  height: 3024,
  category: 'coast', // 'coast' | 'mountain' | 'night' | 'urban'
  highlightBadge: { en: 'Deep Sky · M42', zh: '深空 · 猎户座大星云' }, // Optional badge
  title: { en: 'Basalt Shore at Dusk', zh: '暮色玄武岩岸' },
  location: { en: 'Seogwipo, Jeju', zh: '韩国济州 · 西归浦' },
  date: '2026-04-12', // Optional: omit if unknown
  coordinates: { lat: 33.2412, lon: 126.5612 }, // Optional: renders GPS & OpenStreetMap link
  story: {
    en: 'Shot along the coastal trail right after the clouds broke.',
    zh: '云层散开后沿着海岸步道拍下的瞬间。',
  },
  exif: {
    camera: 'Apple iPhone 16 Pro',
    lens: 'iPhone 16 Pro back triple camera 6.765mm f/1.78',
    focalLength: '24mm',
    aperture: 'f/1.8',
    shutter: '1/250s',
    iso: '64',
  },
}
```

- **Live Photos (`liveVideoSrc`)**: Cards in `PhotoGallery` auto-play muted looping `.mp4` with the `LIVE` / `实况` badge (automatically pausing to show the crisp `poster` still when `prefers-reduced-motion: reduce` is enabled), and `LightboxModal` provides an interactive `Play Live / Pause Live` toggle.
- **Optional fields**: Omit `date`, `coordinates`, `liveVideoSrc`, or `highlightBadge` whenever unavailable—never fabricate unverified dates or GPS coordinates. If a photo only has a camera label (e.g. `影石 Luna Ultra · Leica`), `LightboxModal` still displays the `Device & Parameters` section cleanly.

---

## 5. Verification & Deployment Checklist / 发布前检查清单

Before pushing to `master`:

推送到 `master` 前建议执行以下检查：

1. **Typecheck / 类型检查**:
   ```bash
   npm run typecheck
   ```
2. **Production build / 生产构建**:
   ```bash
   npm run build
   ```
   Confirm `dist/index.html`, `dist/gallery/index.html`, `dist/publications/index.html`, and `dist/404.html` are generated cleanly.
3. **Local preview / 本地预览**:
   ```bash
   npm run preview
   ```
   Verify both `/` and `/gallery/`, test `EN / 中文`, `Light / Dark`, BibTeX modal, category filters, Live Photo playback/pause, GPS map links, and lightbox keyboard navigation (`Esc`, `←`, `→`).
4. **Push to GitHub / 推送触发自动部署**:
   ```bash
   git add -A
   git commit -m "Update homepage content"
   git push origin master
   ```
   GitHub Actions (`.github/workflows/deploy.yml`) will automatically build and publish to `https://diyago-zzh.github.io` once **Settings → Pages → Source** is set to **GitHub Actions**.
