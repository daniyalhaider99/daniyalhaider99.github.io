/**
 * Static prerender: turns the client build into one complete HTML file per
 * route, so search engines and AI crawlers that do not run JavaScript still
 * get the full content, metadata and JSON-LD. Runs after both Vite builds.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const ssr = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const HEAD = /<!--head:start-->[\s\S]*?<!--head:end-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error('prerender: index.html is missing the head markers or the empty #root');
}

for (const route of ssr.routes) {
  const html = template
    .replace(HEAD, () => ssr.headFor(route))
    .replace(ROOT, () => `<div id="root">${ssr.render(route)}</div>`);

  const outFile =
    route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`prerendered ${route}`);
}

fs.writeFileSync(path.join(dist, 'sitemap.xml'), ssr.sitemapXml());
fs.writeFileSync(path.join(dist, 'llms.txt'), ssr.llmsTxt());
console.log('wrote sitemap.xml, llms.txt');

fs.rmSync(ssrDir, { recursive: true, force: true });
