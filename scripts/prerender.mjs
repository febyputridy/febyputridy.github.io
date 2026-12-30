// Pre-renders every route to static HTML for GitHub Pages, then writes 404.html, sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = process.env.VITE_SITE_URL ?? 'https://febyputridy.github.io';
const BASE = (process.env.VITE_BASE ?? '/').replace(/\/$/, '');
const { render, routes } = await import(pathToFileURL(join(process.cwd(), 'dist-server/entry-server.js')).href);
const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = (route) => `${SITE}${BASE}${route === '/' ? '/' : `${route}/`}`;

for (const route of routes) {
  const { html, head } = render(route);
  if (!head) throw new Error(`prerender: ${route} has no <Seo />`);
  const tags = `<link rel="canonical" href="${url(route)}" />\n    <meta property="og:title" content="${esc(head.title)}" />\n    <meta property="og:description" content="${esc(head.description)}" />`;
  const out = template
    .replace(/<html lang="[^"]*"/, `<html lang="${head.lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(head.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, () => `<meta name="description" content="${esc(head.description)}" />`)
    .replace('</head>', () => `    ${tags}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  const file = route === '/' ? 'dist/index.html' : join('dist', route, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, out);
}

writeFileSync('dist/404.html', template);
writeFileSync('dist/.nojekyll', '');
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${url(r)}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url('/')}sitemap.xml\n`);
console.log(`prerender: ${routes.length} pages, 404.html, sitemap.xml, robots.txt`);
