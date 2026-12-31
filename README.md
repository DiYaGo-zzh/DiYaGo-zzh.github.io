# DiYaGo — Zhihong Zheng (郑智鸿)

Personal academic homepage and landscape photography gallery for **Zhihong Zheng (郑智鸿 / DiYaGo)**, built with Vite, React, TypeScript, and Tailwind CSS v4.

**郑智鸿 (DiYaGo)** 的个人学术主页与风景摄影空间，基于 Vite、React、TypeScript 与 Tailwind CSS v4 构建。

---

## Dual-Space Architecture / 双空间结构

The site separates scholarly identity and personal photography into two cohesive visual spaces under a single codebase (`/` and `/gallery/`):

网站在同一代码库下划分了两个互不干扰、体验连贯的独立空间：

1. **Academic Space / 学术空间 (`/`, `/publications/`)**
   - Bilingual profile (`EN` / `中文`), Xiamen University affiliation, and advisors.
   - Research interests, recent news, honors (including the 2025 National Scholarship for Graduate Students / 2025年研究生国家奖学金), publications with one-click BibTeX modal, and education timeline.
   - 学术简介、导师信息、研究方向、最新动态、荣誉奖项、代表论文（含一键复制 BibTeX 弹窗）与教育经历时间线。

2. **Personal & Gallery Space / 生活与摄影空间 (`/gallery/`)**
   - Adaptive masonry landscape gallery with category filters (`All` / `Coast` / `Mountain` / `Night` / `Urban`) and a darkroom EXIF lightbox (`Esc`, `←`, `→`).
   - Hobbies grid and short field notes.
   - 自适应瀑布流风景摄影画廊，支持分类筛选与暗房风 EXIF 详情灯箱，附带兴趣爱好卡片与摄影随笔。

3. **Bilingual & Theme System / 双语与主题切换**
   - Instant `EN / 中文` switching persisted in `localStorage`.
   - `Light` (Warm Paper `#FAFAF8`), `Dark` (Darkroom Slate `#0E1013`), and `System` modes with no-flash initialization in `index.html`.

---

## Project Structure / 项目目录

```text
DiYaGo-Homepage/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── public/
│   ├── avatar.jpg                 # Profile avatar
│   ├── icons/                     # Favicons & web manifest
│   └── photos/
│       └── samples/               # Built-in sample placeholder SVGs
├── scripts/
│   ├── postbuild.mjs              # Generates /gallery/, /publications/, and 404.html SPA fallbacks
│   └── sync-photos.mjs            # Scans public/photos/ and extracts EXIF metadata via exifr
├── src/
│   ├── components/
│   │   ├── academic/              # Academic UI sections & BibTeX modal
│   │   ├── layout/                # Header, SpaceSwitcher, Footer
│   │   └── personal/              # Personal hero, masonry gallery, lightbox, hobbies, notes
│   ├── context/AppContext.tsx     # Locale, theme, and dual-space URL routing state
│   ├── data/
│   │   ├── academic.ts            # Academic profile, news, honors, publications, education
│   │   ├── gallery.ts             # Gallery categories & photo entries
│   │   ├── i18n.ts                # Shared bilingual UI copy
│   │   └── personal.ts            # Personal intro, hobbies, and field notes
│   ├── types/site.ts              # TypeScript interfaces for all data models
│   ├── App.tsx
│   ├── index.css                  # Tailwind v4 theme & CSS custom properties
│   └── main.tsx
├── CONTENT_GUIDE.md               # Detailed bilingual content & photo maintenance guide
├── index.html
├── package.json
└── vite.config.ts
```

---

## Local Development / 本地开发命令

Requires Node.js (Node 20+ or Node 22 recommended; GitHub Actions uses Node 22).

需要安装 Node.js（推荐 Node 20+ 或 Node 22，CI 工作流使用 Node 22）。

```bash
# Install dependencies / 安装依赖
npm install

# Start local dev server / 启动本地开发服务器
npm run dev

# Run TypeScript strict typecheck / 运行 TypeScript 严格类型检查
npm run typecheck

# Build production bundle + SPA fallbacks / 构建生产产物并生成静态路由回退页面
npm run build

# Preview built dist/ locally / 本地预览构建后的 dist/ 产物
npm run preview

# Scan public/photos/ (excluding samples/) and print EXIF metadata snippets
# 扫描 public/photos/（自动跳过 samples/）并提取 EXIF 元数据生成代码片段
npm run sync:photos
```

---

## Content & Photo Maintenance / 内容与摄影作品维护

All editable content lives under `src/data/` so you rarely need to touch UI components:

所有日常需要更新的文本与图片配置都集中在 `src/data/` 目录下：

- **Academic data / 学术内容**：`src/data/academic.ts`
- **Personal intro, hobbies & notes / 个人简介、爱好与随笔**：`src/data/personal.ts`
- **Photo gallery entries / 摄影画廊作品**：`src/data/gallery.ts`（配合 `public/photos/` 与 `npm run sync:photos`）
- **UI labels / 界面固定文案**：`src/data/i18n.ts`

See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for step-by-step instructions and ready-to-copy templates.

完整编辑示例与照片导入流程请查阅 [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)。

---

## GitHub Pages Deployment / GitHub Pages 部署指南

### 1. Standard Deployment from `DiYaGo-zzh/DiYaGo-zzh.github.io` (Recommended)

This repository includes `.github/workflows/deploy.yml`, which automatically builds `dist/` and deploys to GitHub Pages whenever changes are pushed to `master` (or triggered manually via `workflow_dispatch`).

本仓库已内置 `.github/workflows/deploy.yml`，每当代码推送到 `master` 分支（或手动触发 `workflow_dispatch`）时会自动完成构建与部署：

1. **Repository Visibility / 仓库公开权限**：
   - Ensure `DiYaGo-zzh/DiYaGo-zzh.github.io` is **Public** so visitors can access `https://diyago-zzh.github.io` (GitHub Free plans require user site repositories `<username>.github.io` to be Public for GitHub Pages hosting).
   - 请确保 `DiYaGo-zzh/DiYaGo-zzh.github.io` 保持为 **Public（公开）**，以便访客正常访问 `https://diyago-zzh.github.io`（GitHub 免费版要求 `<username>.github.io` 仓库公开才能启用 Pages）。
2. **Switch Pages Source to GitHub Actions / 切换 Pages 部署源**：
   - Go to **Settings → Pages → Build and deployment → Source** on GitHub and select **GitHub Actions** (instead of *Deploy from a branch*).
   - 在 GitHub 仓库页面进入 **Settings → Pages → Build and deployment → Source**，将部署源从旧分支模式切换为 **GitHub Actions**。
3. **SPA Direct Route Support / 静态路由直达支持**：
   - `npm run build` runs `scripts/postbuild.mjs`, copying `dist/index.html` to `dist/gallery/index.html`, `dist/publications/index.html`, and `dist/404.html` so direct visits to `/gallery/` return HTTP 200 on GitHub Pages.
   - `npm run build` 会自动执行 `scripts/postbuild.mjs`，生成 `/gallery/index.html`、`/publications/index.html` 和 `404.html`，确保直接访问 `https://diyago-zzh.github.io/gallery/` 返回 HTTP 200。

> **Legacy History Backup / 旧版记录备份**：The original Jekyll `academicpages` commit history is preserved locally on branch `backup/academicpages`.

---

### 2. Optional Pattern: Private Source Repo + Public `DiYaGo-zzh.github.io` Repo

If you prefer keeping your source code, unpublished drafts, or raw high-resolution photos in a **Private** repository while still hosting the public website at `https://diyago-zzh.github.io`:

如果你希望将源代码、未公开草稿或高分辨率原图存放在**私有仓库**中，仅把最终静态编译产物发布到公开的 `DiYaGo-zzh.github.io`：

1. Create a **Private** repository (e.g. `DiYaGo-zzh/homepage-source`) to hold this full Vite/React source tree.
   创建一个私有仓库（如 `DiYaGo-zzh/homepage-source`）存放完整源码。
2. Keep `DiYaGo-zzh/DiYaGo-zzh.github.io` **Public** with GitHub Pages set to deploy from its `master` branch root (with an empty `.nojekyll` file in the deployed output so GitHub Pages skips Jekyll).
   保持 `DiYaGo-zzh/DiYaGo-zzh.github.io` 为 **Public**，Pages 设置为从 `master` 分支根目录部署（并在产物中包含 `.nojekyll` 文件跳过 Jekyll 处理）。
3. In the private repo's GitHub Actions workflow, run `npm ci && npm run build`, touch `dist/.nojekyll`, and push **only** `./dist` to `DiYaGo-zzh/DiYaGo-zzh.github.io` (for example using `peaceiris/actions-gh-pages` with a Deploy Key or Fine-grained PAT stored in repository secrets).
   在私有仓库的 Action 中运行 `npm ci && npm run build` 并创建 `dist/.nojekyll`，随后仅将 `./dist` 目录推送到公开仓库的 `master` 分支（注意：公开站点的前端静态资源、照片与文本依然会暴露在公网，私有仓库只保护源码历史与未构建进 `dist/` 的草稿/原图）。
