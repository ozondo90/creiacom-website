// Injects the server-rendered HTML of each page into the built files in dist/.
// Run after `vite build` and `vite build --ssr src/entry-server.tsx` (npm run build).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const { pages } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);

const placeholder = '<div id="root"></div>';

for (const [file, render] of Object.entries(pages)) {
  const target = path.join(dist, file);
  const html = await readFile(target, 'utf8');
  if (!html.includes(placeholder)) throw new Error(`${file}: ${placeholder} not found`);
  const app = render();
  await writeFile(target, html.replace(placeholder, `<div id="root">${app}</div>`));
  console.log(`prerendered ${file} (${Math.round(app.length / 1024)} KiB of HTML)`);
}

await rm(serverDir, { recursive: true, force: true });
