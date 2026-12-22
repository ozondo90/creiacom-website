// Build-time prerendering (cahier accueil 4.4, cahier vidéo 6.4): renders each
// page to HTML so its texts are in the page source for search engines.
// The browser then takes over with hydrateRoot (src/main.tsx).
// See scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import App from './App';
import VideoIAPage from './pages/video-ia/VideoIAPage';

export const pages: Record<string, () => string> = {
  'index.html': () => renderToString(<App />),
  'video-ia/index.html': () => renderToString(<VideoIAPage />),
};
