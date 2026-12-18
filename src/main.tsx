import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { SettingsProvider } from './app/settings-context';
import { Toaster } from './components/layout/Toaster';
import { db } from './db/schema';
import { notify } from './lib/events';
import './index.css';

// Register the service worker (offline support) in production builds only.
if (import.meta.env.PROD) {
  void import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true }));
}

// Surface storage problems (private mode, quota, blocked upgrade) instead of failing silently.
db.open().catch((e: unknown) => {
  notify({ kind: 'error', title: 'Local storage unavailable', body: e instanceof Error ? e.message : String(e) });
});
// Ask the browser to keep training data even under storage pressure.
void navigator.storage?.persist?.().catch(() => undefined);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <App />
      <Toaster />
    </SettingsProvider>
  </StrictMode>,
);
