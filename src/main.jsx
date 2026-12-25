import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './os-tailwind.css';
import './styles.css';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { tryRecoverChunkError } from './utils/chunkRecovery.js';

// Automatically reload once if a new GitHub Pages deploy replaced old hashed chunks
window.addEventListener('vite:preloadError', event => {
  event.preventDefault();
  tryRecoverChunkError();
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
