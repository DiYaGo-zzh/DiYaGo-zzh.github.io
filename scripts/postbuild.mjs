import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = resolve(rootDir, 'dist');
const indexHtmlPath = resolve(distDir, 'index.html');

if (!existsSync(indexHtmlPath)) {
  console.error(`postbuild error: ${indexHtmlPath} does not exist. Run vite build first.`);
  process.exit(1);
}

const spaFallbacks = [
  resolve(distDir, 'gallery', 'index.html'),
  resolve(distDir, 'publications', 'index.html'),
  resolve(distDir, '404.html'),
];

for (const target of spaFallbacks) {
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(indexHtmlPath, target);
  console.log(`postbuild: copied index.html -> ${target.replace(`${rootDir}/`, '')}`);
}
