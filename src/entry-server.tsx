import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getRouteSeo } from './data/seo';

export function renderRoute(url: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={url} />
    </StrictMode>,
  );
  const seo = getRouteSeo(url);
  return { html, seo };
}
