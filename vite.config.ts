import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Inlines the small above-the-fold entry CSS into index.html (eliminating
 * render-blocking CSS requests without FOUC) and preloads the critical Latin
 * Inter WOFF2 font.
 */
function criticalAssetsPlugin(): Plugin {
  return {
    name: 'critical-assets',
    enforce: 'post',
    apply: 'build',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') {
        return;
      }

      let html = htmlAsset.source;

      // Preload only the critical Latin Inter WOFF2 font.
      const fontFile = Object.keys(bundle).find(
        (key) => key.startsWith('assets/inter-latin-') && key.endsWith('.woff2'),
      );
      if (fontFile) {
        const preloadTag = `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/${fontFile}" />\n`;
        html = html.replace('</head>', `${preloadTag}  </head>`);
      }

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
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), criticalAssetsPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          return undefined;
        },
      },
    },
  },
});
