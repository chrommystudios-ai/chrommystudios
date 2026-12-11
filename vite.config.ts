import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { PAGE_SEO, type PageSeo } from './src/lib/seo-data.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function injectRouteSeo(templateHtml: string, seo: PageSeo): string {
  const safeTitleText = escapeHtmlText(seo.title);
  const safeTitleAttr = escapeHtmlAttr(seo.title);
  const safeDescAttr = escapeHtmlAttr(seo.description);
  const safeCanonical = escapeHtmlAttr(seo.canonical);

  return templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitleText}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${safeDescAttr}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${safeCanonical}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[^>]*>/,
      `<meta property="og:title" content="${safeTitleAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[^>]*>/,
      `<meta property="og:description" content="${safeDescAttr}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[^>]*>/,
      `<meta property="og:url" content="${safeCanonical}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"[^>]*>/,
      `<meta name="twitter:title" content="${safeTitleAttr}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[^>]*>/,
      `<meta name="twitter:description" content="${safeDescAttr}" />`,
    );
}

/**
 * Inlines the above-the-fold entry stylesheet into index.html (eliminating
 * render-blocking CSS requests without FOUC) and emits static per-route HTML
 * files for Cloudflare Pages so crawlers receive page-specific metadata.
 */
function criticalAssetsAndSeoPlugin(): Plugin {
  return {
    name: 'critical-assets-and-seo',
    enforce: 'post',
    apply: 'build',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') {
        return;
      }

      let html = htmlAsset.source;

      // Inline the entry stylesheet to eliminate the render-blocking CSS request.
      const cssMatch = html.match(/<link\s+rel="stylesheet"[^>]*href="\/(assets\/index-[^"]+\.css)"[^>]*>/);
      if (cssMatch?.[1]) {
        const cssKey = cssMatch[1];
        const cssAsset = bundle[cssKey];
        if (cssAsset && cssAsset.type === 'asset' && typeof cssAsset.source === 'string') {
          html = html.replace(cssMatch[0], `<style>${cssAsset.source}</style>`);
          delete bundle[cssKey];
        }
      }

      htmlAsset.source = html;

      // Emit route-specific static HTML files for Cloudflare Pages clean URLs.
      for (const seo of Object.values(PAGE_SEO)) {
        if (seo.path === '/') continue;
        const fileName = `${seo.path.replace(/^\/+/, '')}.html`;
        this.emitFile({
          type: 'asset',
          fileName,
          source: injectRouteSeo(html, seo),
        });
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), criticalAssetsAndSeoPlugin()],
});
