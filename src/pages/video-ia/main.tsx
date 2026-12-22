import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import VideoIAPage from './VideoIAPage';
import '../../index.css';

const container = document.getElementById('root')!;
const page = (
  <StrictMode>
    <VideoIAPage />
  </StrictMode>
);

// The production build ships prerendered HTML (scripts/prerender.mjs): reuse it.
if (container.hasChildNodes()) hydrateRoot(container, page);
else createRoot(container).render(page);
