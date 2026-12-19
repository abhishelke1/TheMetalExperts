import assert from 'node:assert/strict';

const origin = 'https://themetalexperts.in';
async function request(path) {
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, `HTTP ${response.status} at ${path}`);
  assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i);
  return response;
}

const read = async (path) => (await request(path)).text();
const iconPath = '/brand/icon-512.png';
const png = await request(iconPath);
assert.match(png.headers.get('content-type') || '', /^image\/png\b/);
const icon = Buffer.from(await png.arrayBuffer());
assert.equal(icon.readUInt32BE(16), 512, 'Incorrect favicon width');
assert.equal(icon.readUInt32BE(20), 512, 'Incorrect favicon height');
const fallback = Buffer.from(await (await request('/favicon.ico')).arrayBuffer());
assert.deepEqual([...fallback.subarray(0, 4)], [0, 0, 1, 0], 'Invalid ICO header');
assert.ok(fallback.readUInt16LE(4) > 0, 'No images in fallback favicon');

const sitemap = await read('/sitemap.xml');
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
  assert.equal(new URL(url).origin, origin);
  return new URL(url).pathname;
});
assert.ok(pages.length && new Set(pages).size === pages.length, 'Missing or repeated sitemap URLs');
assert.ok((await read('/robots.txt')).includes('Sitemap: ' + origin + '/sitemap.xml'));

const queue = ['/', ...pages];
const titles = new Map();
const failures = [];
async function checkNext() {
  while (queue.length) {
    const path = queue.shift();
    try {
      const html = await read(path);
      const icons = html.match(/<link\b[^>]*rel="icon"[^>]*>/gi) || [];
      assert.ok(icons[0]?.includes(`href="${iconPath}"`), 'Missing primary TME favicon');
      const canonical = path === '/' ? '/en' : path;
      const title = html.match(/<title>(.+?)<\/title>/)?.[1];
      assert.ok(title, 'No HTML title');
      assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Expected one H1');
      assert.ok(html.includes('name="description" content="'), 'No description');
      assert.doesNotMatch(html, /name="robots"[^>]*noindex/i);
      assert.ok(html.includes(`rel="canonical" href="${origin}${canonical}"`), 'Incorrect canonical');
      for (const lang of ['en', 'mr', 'hi', 'x-default']) {
        const target = canonical.replace(/^\/[^/]+/, '/' + (lang === 'x-default' ? 'en' : lang));
        assert.ok(pages.includes(target) && html.toLowerCase().includes(
          `hreflang="${lang}" href="${origin}${target}"`
        ), 'Missing language link for ' + lang);
      }
      const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1] || '[]');
      assert.ok(data.some(item => item['@type'] === 'LocalBusiness'), 'Missing business data');
      if (path !== '/') {
        assert.ok(!titles.has(title), 'Same title as ' + titles.get(title));
        titles.set(title, path);
      }
    } catch (error) {
      failures.push([path, error.message.slice(0, 120)]);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, checkNext));
console.log(`Checked homepage and ${pages.length} sitemap URLs. ${failures.length} failures.`);
if (failures.length) {
  console.error(failures);
  process.exitCode = 1;
}
