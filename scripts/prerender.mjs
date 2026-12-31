// Writes the rendered page into dist/index.html so crawlers and link previews
// get the full content without running JavaScript.
import {readFile, rm, writeFile} from 'node:fs/promises';

const page = new URL('../dist/index.html', import.meta.url);
const ssrDir = new URL('../dist-ssr/', import.meta.url);
const emptyRoot = '<div id="root"></div>';

const {render} = await import(new URL('entry-server.js', ssrDir).href);
const template = await readFile(page, 'utf8');
if (!template.includes(emptyRoot)) {
  throw new Error(`prerender: ${emptyRoot} not found in dist/index.html`);
}
const html = render();
if (!html.includes('<h1')) {
  throw new Error('prerender: rendered page has no <h1>');
}
await writeFile(page, template.replace(emptyRoot, () => `<div id="root">${html}</div>`));
await rm(ssrDir, {recursive: true, force: true});
console.log(`prerendered dist/index.html (${html.length} characters of markup)`);
