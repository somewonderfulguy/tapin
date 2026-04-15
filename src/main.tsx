import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

async function enableMSW() {
  if (import.meta.env.VITE_MSW_ENABLED !== 'true') {
    return;
  }

  const { worker } = await import('./api/msw/browser.ts');
  return worker.start({
    quiet: true,
    onUnhandledRequest: 'bypass',
  });
}

enableMSW()
  .catch((error) => console.error('Error enabling MSW:', error))
  .then(async () => {
    const { App } = await import('./App/index.ts');
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  })
  .catch((error) => console.error('Error rendering App:', error));
