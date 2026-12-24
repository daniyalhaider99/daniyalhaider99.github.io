import React from 'react';
import ReactDOM from 'react-dom/client';
import Root from './Root';

const container = document.getElementById('root')!;
const tree = (
  <React.StrictMode>
    <Root path={window.location.pathname} />
  </React.StrictMode>
);

// Production pages arrive prerendered (see scripts/prerender.mjs): hydrate
// them. The dev server serves an empty shell: render from scratch.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, tree);
} else {
  ReactDOM.createRoot(container).render(tree);
}
