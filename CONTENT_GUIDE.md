# Content & Photography Maintenance Guide / 内容与摄影维护指南

This guide explains how to update academic records, personal essays, and landscape photos without touching UI components.

本指南说明如何在不修改 UI 组件代码的情况下，快速更新学术主页信息、个人随笔及风景摄影画廊。

---

## 1. Quick Reference / 速查表

| Content / 内容 | File / 文件 | Main Exports / 核心导出 |
| :--- | :--- | :--- |
| Academic bio, news, honors, papers, education / 学术资料、动态、荣誉、论文、经历 | `src/data/academic.ts` | `ACADEMIC_PROFILE`, `RESEARCH_INTERESTS`, `RECENT_NEWS`, `HONORS`, `PUBLICATIONS`, `EDUCATION` |
| Personal hero, hobbies, field notes / 个人空间简介、爱好、摄影随笔 | `src/data/personal.ts` | `PERSONAL_PROFILE`, `HOBBIES`, `FIELD_NOTES` |
| Gallery categories & photo items / 画廊分类与照片列表 | `src/data/gallery.ts` | `GALLERY_CATEGORIES`, `PHOTOS` |
| Interface labels & headings / 界面双语固定文案 | `src/data/i18n.ts` | `UI_COPY` |
| Photo files on disk / 摄影图片文件目录 | `public/photos/` | Store real photos directly here (do not put them in `samples/`) |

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

Example entry:

```ts
{
  id: 'landscape-photography',
  icon: 'camera',
  title: { en: 'Landscape Photography', zh: '风景摄影' },
  subtitle: { en: 'Light & Horizon', zh: '光影与地平线' },
  description: {
    en: 'Short bilingual description...',
    zh: '简短的中文描述……',
  },
  tags: [
    { en: 'Seascape', zh: '海景' },
    { en: 'Blue Hour', zh: '蓝调时刻' },
  ],
}
```

### Field Notes (`FIELD_NOTES`)

```ts
{
  id: 'xiamen-dawn-walk',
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

## 4. Adding Real Landscape Photos / 添加风景摄影作品

Currently, the gallery renders sample SVG placeholders located in `public/photos/samples/` and tagged with `isSample: true`. Follow this workflow when adding your own photographs:

当前画廊默认使用位于 `public/photos/samples/` 的示例 SVG 占位图（标记为 `isSample: true`）。上传真实摄影作品请按以下步骤操作：

### Step 1: Optimize & Place Images in `public/photos/` / 准备图片并放入目录

- Export web-friendly `.jpg` / `.jpeg` / `.webp` / `.avif` files (recommended ~2000–2400px on the long edge, keeping EXIF metadata intact if you want camera parameters extracted automatically).
- Save them directly inside `public/photos/` (or subfolders such as `public/photos/2026/`).
- **Important**: Do **not** place real photos inside `public/photos/samples/`, as the sync script intentionally skips `samples/`.
- 建议导出长边 2000–2400px 的 `.jpg` / `.webp` 图片（保留 EXIF 元数据），直接放入 `public/photos/`（可按年份建子目录，但不要放进 `samples/`）。

### Step 2: Run the EXIF Sync Script / 运行 EXIF 同步脚本

```bash
npm run sync:photos
```

Or output raw JSON only:

```bash
npm run sync:photos -- --json
```

`scripts/sync-photos.mjs` automatically:
1. Scans `public/photos/` (excluding `samples/` and dotfiles).
2. Reads EXIF fields (`Make`, `Model`, `LensModel`, `FocalLength` / `FocalLengthIn35mmFormat`, `FNumber`, `ExposureTime`, `ISO`, `DateTimeOriginal` / `CreateDate`, `ExifImageWidth`, `ExifImageHeight`) via `exifr`.
3. Prints ready-to-copy JSON and TypeScript snippets containing `id`, `src` (`/photos/...`), `title`, and `exif`.

### Step 3: Register Photos in `src/data/gallery.ts` / 写入画廊配置

Paste the generated items into `PHOTOS` in `src/data/gallery.ts`, fill in `category` (`'coast' | 'mountain' | 'night' | 'urban'`), `width`, `height`, bilingual `title`, `location`, `story`, and omit `isSample` (or set `isSample: false`):

```ts
{
  id: 'hulishan-sunset',
  src: '/photos/hulishan-sunset.jpg',
  width: 2400,
  height: 1600,
  category: 'coast',
  title: { en: 'Hulishan Dusk', zh: '胡里山暮色' },
  location: { en: 'Xiamen, Fujian', zh: '福建 · 厦门' },
  date: '2026-04-12',
  story: {
    en: 'Shot along the coastal trail right after rain cleared.',
    zh: '雨后沿着环岛路步道等待晚霞散开的一刻。',
  },
  exif: {
    camera: 'Sony A7M4',
    lens: 'FE 24-70mm F2.8 GM II',
    focalLength: '35mm',
    aperture: 'f/8',
    shutter: '1/125s',
    iso: '100',
  },
}
```

> Once your real photos are added, you can remove the sample placeholder entries from `PHOTOS` in `src/data/gallery.ts` (and optionally delete `public/photos/samples/`).
> 添加真实摄影作品后，可从 `src/data/gallery.ts` 中删除示例占位条目（也可按需移除 `public/photos/samples/`）。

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
   Verify both `/` and `/gallery/`, test `EN / 中文`, `Light / Dark`, BibTeX modal, category filters, and lightbox keyboard navigation (`Esc`, `←`, `→`).
4. **Push to GitHub / 推送触发自动部署**:
   ```bash
   git add -A
   git commit -m "Update homepage content"
   git push origin master
   ```
   GitHub Actions (`.github/workflows/deploy.yml`) will automatically build and publish to `https://diyago-zzh.github.io` once **Settings → Pages → Source** is set to **GitHub Actions**.
