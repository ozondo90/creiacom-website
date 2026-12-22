// Build-time prerendering of the homepage (cahier accueil, 4.4): renders the
// page to HTML so its texts are in the page source for search engines.
// The browser then takes over with hydrateRoot (src/main.tsx).
// See scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import App from './App';

export const pages: Record<string, () => string> = {
  'index.html': () => renderToString(<App />),
};
