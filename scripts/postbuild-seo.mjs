import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// Compile with Vite's production environment so the server and client use the same site URL and settings.
const outDir = 'node_modules/.tme-render';
await build({
  configFile: false,
  publicDir: false,
  logLevel: 'warn',
  esbuild: { jsx: 'automatic' },
  build: {
    ssr: 'src/prerender.jsx',
    outDir,
    rollupOptions: { output: { entryFileNames: 'render.mjs', chunkFileNames: '[name]-[hash].mjs' } },
  },
});
const { base, languages, routes, render } = await import(
  pathToFileURL(path.resolve(outDir, 'render.mjs'))
);
const template = fs.readFileSync('dist/index.html', 'utf8');
const entries = [];
const titles = new Set();
const pages = new Set(languages.flatMap((l) => routes.map((route) => '/' + l + route)));
const linked = new Set(languages.map((l) => '/' + l));
for (const route of routes) {
  const links = [...languages, 'x-default']
    .map((l) => {
      const href = base + '/' + (l === 'x-default' ? 'en' : l) + route;
      return `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`;
    })
    .join('\n');
  for (const lang of languages) {
    const pathname = '/' + lang + route;
    const { head, body } = await render(pathname);
    const title = head.match(/<title>(.+?)<\/title>/)?.[1];
    if (
      !title ||
      titles.has(title) ||
      !head.includes('rel="canonical" href="' + base + pathname + '"') ||
      !head.includes('name="description"') ||
      (body.match(/<h1\b/g) || []).length !== 1 ||
      !body.includes('application/ld+json') ||
      head.includes('noindex')
    ) {
      throw new Error('Invalid or duplicate page at ' + pathname + ' (' + title + ')');
    }
    const schemas = JSON.parse(body.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    const expected = ['LocalBusiness'];
    if (route) expected.push('BreadcrumbList');
    if (/^\/(services|nashik)\//.test(route)) expected.push('Service');
    for (const type of expected) {
      if (!schemas.some((schema) => schema['@type'] === type))
        throw new Error('Missing ' + type + ' at ' + pathname);
    }
    for (const [, url] of body.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
      const target = url.split(/[?#]/)[0];
      if (pages.has(target)) linked.add(target);
      else if (!fs.existsSync('dist' + target))
        throw new Error('Broken link at ' + pathname + ' to ' + target);
    }
    titles.add(title);
    const html = template
      .replace('<html lang="en">', '<html lang="' + lang + '">')
      .replace('</head>', () => head + '</head>')
      .replace('<div id="root"></div>', () => body);
    const folder = 'dist' + pathname;
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(folder + '/index.html', html);
    fs.writeFileSync(folder + '.html', html);
    entries.push(`  <url>\n    <loc>${base}${pathname}</loc>\n${links}\n  </url>`);
  }
}
for (const page of pages) {
  if (!linked.has(page)) throw new Error('Missing internal link to ' + page);
}
// Give crawlers and link previews real HTML at the bare domain. Keep /en canonical.
fs.copyFileSync('dist/en/index.html', 'dist/index.html');
fs.writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
);
fs.writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + base + '/sitemap.xml\n');
console.log('Rendered ' + entries.length + ' localized pages and generated sitemap.xml and robots.txt.');
