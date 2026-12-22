import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';
import {FAQ} from './src/pages/video-ia/content';

/**
 * Adds the FAQPage structured data to /video-ia/ (cahier vidéo, 6.3), built word
 * for word from the FAQ of src/pages/video-ia/content.ts so the two never drift.
 */
const videoFaqJsonLd = (): Plugin => ({
  name: 'video-faq-jsonld',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      if (!ctx.path.includes('video-ia')) return html;
      const data = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {'@type': 'Answer', text: item.answer},
        })),
      };
      const json = JSON.stringify(data).replace(/</g, '\\u003c');
      return html.replace('</head>', `    <script type="application/ld+json">${json}</script>\n  </head>`);
    },
  },
});

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), videoFaqJsonLd()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    // One HTML entry per page: / (homepage) and /video-ia/ (sales page)
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          videoIa: path.resolve(__dirname, 'video-ia/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
