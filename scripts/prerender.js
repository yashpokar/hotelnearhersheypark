/* eslint-disable */
// Pre-renders each route to static HTML so crawlers (and social/non-JS bots) get
// fully-formed pages with per-route <title>, meta, and JSON-LD already in the markup.
// Uses a locally installed Chrome (no puppeteer download). Runs after `build`.
// Set CHROME_BIN to override the browser path. Skips gracefully if no Chrome is found.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const build = path.join(root, 'build');
const PORT = 8099;
const BASEURL = `http://localhost:${PORT}`;

if (!fs.existsSync(path.join(build, 'index.html'))) {
  console.error('No build/ found — run the build first. Skipping prerender.');
  process.exit(0);
}

const candidates = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = candidates.find((c) => {
  try {
    return fs.existsSync(c);
  } catch (e) {
    return false;
  }
});
if (!chrome) {
  console.error('No Chrome found (set CHROME_BIN). Skipping prerender — SPA still ships.');
  process.exit(0);
}

const data = fs.readFileSync(path.join(root, 'src', 'data.ts'), 'utf8');
const slugs = (a, b) => {
  const s = data.indexOf(a);
  const e = data.indexOf(b, s);
  return [...data.slice(s, e === -1 ? undefined : e).matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
};
const routes = [
  '/',
  '/rooms',
  '/amenities',
  '/gallery',
  '/attractions',
  '/area-guide',
  '/location',
  ...slugs('export const ROOMS', 'export const getRoom').map((s) => `/rooms/${s}`),
  ...slugs('export const ATTRACTIONS', 'export const getAttraction').map((s) => `/attractions/${s}`),
];

const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.webp': 'image/webp',
};
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = path.join(build, p);
  try {
    if (fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  } catch (e) {
    if (path.extname(p)) {
      res.writeHead(404);
      return res.end('not found');
    }
    f = path.join(build, 'index.html');
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

server.listen(PORT, () => {
  let ok = 0;
  for (const route of routes) {
    try {
      const html = execFileSync(
        chrome,
        [
          '--headless=new',
          '--disable-gpu',
          '--no-sandbox',
          '--hide-scrollbars',
          '--virtual-time-budget=12000',
          '--run-all-compositor-stages-before-draw',
          '--dump-dom',
          `${BASEURL}${route}`,
        ],
        { maxBuffer: 64 * 1024 * 1024, encoding: 'utf8', timeout: 40000 }
      );
      const outDir = route === '/' ? build : path.join(build, route);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), '<!doctype html>\n' + html);
      ok++;
      console.log('  prerendered', route);
    } catch (e) {
      console.error('  failed', route, '-', e.message.split('\n')[0]);
    }
  }
  server.close();
  console.log(`\nPre-rendered ${ok}/${routes.length} routes into build/.`);
});
