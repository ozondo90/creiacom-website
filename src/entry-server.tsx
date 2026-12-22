// Build-time prerendering (see scripts/prerender.mjs): renders each page to
// HTML so titles, texts, prices and the FAQ are in the page source for search
// engines. The browser then takes over with hydrateRoot (src/main.tsx).
import { renderToString } from 'react-dom/server';
import App from './App';
import VideoIAPage from './pages/video-ia/VideoIAPage';

export const pages: Record<string, () => string> = {
  'index.html': () => renderToString(<App />),
  'video-ia/index.html': () => renderToString(<VideoIAPage />),
};
