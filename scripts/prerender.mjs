import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_ENTRY = path.join(DIST_DIR, 'ssr', 'entry-server.js');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

const ROUTES = [
  { url: '/', output: 'index.html' },
  { url: '/web-development/', output: 'web-development/index.html' },
  { url: '/ad-generation/', output: 'ad-generation/index.html' },
  { url: '/about/', output: 'about/index.html' },
  { url: '/contact/', output: 'contact/index.html' },
  { url: '/404', output: '404.html' },
];

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceMetaByName(html, name, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(`(<meta\\s+[^>]*name="${name}"[^>]*content=")([^"]*)("[^>]*>)`, 'i');
  return html.replace(regex, `$1${escaped}$3`);
}

function replaceMetaByProperty(html, property, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(`(<meta\\s+[^>]*property="${property}"[^>]*content=")([^"]*)("[^>]*>)`, 'i');
  return html.replace(regex, `$1${escaped}$3`);
}

async function run() {
  const template = await fs.readFile(TEMPLATE_PATH, 'utf-8');
  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);

  for (const route of ROUTES) {
    const { html: appHtml, seo } = ssrModule.renderRoute(route.url);

    let pageHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(seo.title)}</title>`);
    pageHtml = replaceMetaByName(pageHtml, 'description', seo.description);
    pageHtml = replaceMetaByName(pageHtml, 'robots', seo.robots);
    pageHtml = replaceMetaByProperty(pageHtml, 'og:url', seo.canonical ?? 'https://chrommystudios.vercel.app/');
    pageHtml = replaceMetaByProperty(pageHtml, 'og:title', seo.title);
    pageHtml = replaceMetaByProperty(pageHtml, 'og:description', seo.description);
    pageHtml = replaceMetaByName(pageHtml, 'twitter:title', seo.title);
    pageHtml = replaceMetaByName(pageHtml, 'twitter:description', seo.description);

    if (seo.canonical) {
      pageHtml = pageHtml.replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${escapeHtmlAttr(seo.canonical)}" />`,
      );
    } else {
      pageHtml = pageHtml.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, '');
    }

    if (seo.jsonLd) {
      const jsonString = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
      pageHtml = pageHtml.replace(
        /<script id="page-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="page-jsonld" type="application/ld+json">${jsonString}</script>`,
      );
    } else {
      pageHtml = pageHtml.replace(
        /\s*<script id="page-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
        '',
      );
    }

    const outPath = path.join(DIST_DIR, route.output);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, pageHtml, 'utf-8');
    console.log(`Prerendered ${route.url} -> dist/${route.output}`);
  }

  await fs.rm(path.join(DIST_DIR, 'ssr'), { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
