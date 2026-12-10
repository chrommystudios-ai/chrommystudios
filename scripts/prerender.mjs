import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, '.ssr-prerender-tmp');

async function prerender() {
  try {
    await build({
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: 'src/entry-server.tsx',
        outDir: ssrOutDir,
        emptyOutDir: true,
      },
    });

    const serverEntryPath = path.join(ssrOutDir, 'entry-server.js');
    const { render } = await import(pathToFileURL(serverEntryPath).href);
    const appHtml = render();

    if (!appHtml || typeof appHtml !== 'string') {
      throw new Error('Prerender returned empty HTML.');
    }

    const indexPath = path.join(distDir, 'index.html');
    const template = await fs.readFile(indexPath, 'utf8');
    const marker = '<div id="root"></div>';

    if (!template.includes(marker)) {
      throw new Error(`Could not find ${marker} in dist/index.html`);
    }

    const rendered = template.replace(marker, `<div id="root">${appHtml}</div>`);
    await fs.writeFile(indexPath, rendered, 'utf8');
    console.log(`[prerender] Injected ${appHtml.length} bytes of static HTML into dist/index.html`);
  } finally {
    await fs.rm(ssrOutDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
