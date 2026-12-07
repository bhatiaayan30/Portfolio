import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const SITE_URL = 'https://portfolio-ayan-bhatia.vercel.app';

function escapeAttribute(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function setMeta(html, attribute, key, value) {
  const pattern = new RegExp(`<meta ${attribute}="${key}" content="[^"]*"\\s*\\/?>`);
  return html.replace(pattern, `<meta ${attribute}="${key}" content="${escapeAttribute(value)}" />`);
}

function withRouteMetadata(html, project, url) {
  let result = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(project.title)} | Ayan Bhatia</title>`);
  result = result.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`);
  result = setMeta(result, 'property', 'og:title', `${project.title} | Ayan Bhatia`);
  result = setMeta(result, 'property', 'og:description', project.desc);
  result = setMeta(result, 'property', 'og:url', url);
  result = setMeta(result, 'name', 'twitter:title', `${project.title} | Ayan Bhatia`);
  result = setMeta(result, 'name', 'twitter:description', project.desc);
  result = setMeta(result, 'name', 'description', project.desc);
  return result;
}

const root = process.cwd();
const server = await createServer({
  configFile: resolve(root, 'vite.config.js'),
  appType: 'custom',
  server: { middlewareMode: true },
});

try {
  const { projects } = await server.ssrLoadModule('/src/data.js');
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const indexPath = resolve(root, 'dist/index.html');
  const html = await readFile(indexPath, 'utf8');
  const renderRoute = (markup) => {
    const prerendered = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    if (prerendered === html) throw new Error('Could not find the empty #root element in dist/index.html');
    return prerendered;
  };

  const homeMarkup = renderToString(createElement(App, { initialPath: '/' }));
  await writeFile(indexPath, renderRoute(homeMarkup), 'utf8');
  process.stdout.write(`Prerendered home page (${homeMarkup.length.toLocaleString()} HTML characters)\n`);

  for (const project of projects) {
    const route = `/work/${project.slug}/`;
    const markup = renderToString(createElement(App, { initialPath: route }));
    const routeHtml = withRouteMetadata(renderRoute(markup), project, `${SITE_URL}${route}`);
    const routeDirectory = resolve(root, 'dist', 'work', project.slug);
    await mkdir(routeDirectory, { recursive: true });
    await writeFile(resolve(routeDirectory, 'index.html'), routeHtml, 'utf8');
    process.stdout.write(`Prerendered ${route} (${markup.length.toLocaleString()} HTML characters)\n`);
  }
} finally {
  await server.close();
}
