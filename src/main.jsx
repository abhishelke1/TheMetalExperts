import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import { App } from './App';
import { getSavedLanguage } from './i18n/I18nContext';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
function start() {
  if (location.pathname === '/' && root.hasChildNodes()) {
    const preferred = getSavedLanguage();
    const destination = '/' + preferred + location.search + location.hash;
    // The static root is the English page. Load matching HTML for returning visitors.
    if (preferred !== document.documentElement.lang) {
      location.replace(destination);
      return;
    }
    history.replaceState(history.state, '', destination);
  }
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

start();
