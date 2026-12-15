import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import VideoIAPage from './VideoIAPage';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VideoIAPage />
  </StrictMode>,
);
