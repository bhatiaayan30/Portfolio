import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const server = await createServer({
  configFile: resolve(root, 'vite.config.js'),
  appType: 'custom',
  server: { middlewareMode: true },
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const indexPath = resolve(root, 'dist/index.html');
  const html = await readFile(indexPath, 'utf8');
  const markup = renderToString(createElement(App, { initialPath: '/' }));
  const prerendered = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);

  if (prerendered === html) {
    throw new Error('Could not find the empty #root element in dist/index.html');
  }

  await writeFile(indexPath, prerendered, 'utf8');
  process.stdout.write(`Prerendered ${markup.length.toLocaleString()} HTML characters into dist/index.html\n`);
} finally {
  await server.close();
}
