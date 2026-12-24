import React from 'react';
import { renderToString } from 'react-dom/server';
import Root from './Root';

export const render = (path: string) =>
  renderToString(
    <React.StrictMode>
      <Root path={path} />
    </React.StrictMode>,
  );

export { routes, headFor, sitemapXml, llmsTxt } from './seo/seo';
