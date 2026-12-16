/*
 * Prime Mover
 * Copyright (c) 2026 Miloš Milinkov. All rights reserved.
 * Proprietary and confidential. Use, copying, modification or distribution
 * without written permission is prohibited. See the LICENSE file.
 */
import { Component, StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import { currentTranslator, loadLanguage } from './i18n';
import { useSettings } from './state/settings';
import './index.css';

class AppBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    const { t } = currentTranslator();
    return (
      <main role="alert" className="grid h-full place-content-center justify-items-center gap-4 p-6 text-center">
        <p>{t('Something went wrong. Reload to try again.')}</p>
        <button type="button" className="btn-primary" onClick={() => window.location.reload()}>{t('Reload')}</button>
      </main>
    );
  }
}

// A saved non-English language is loaded before the first render, so no English flashes first.
loadLanguage(useSettings.getState().lang)
  .catch(() => useSettings.getState().setLang('en'))
  .finally(() =>
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <AppBoundary>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AppBoundary>
      </StrictMode>,
    ),
  );
