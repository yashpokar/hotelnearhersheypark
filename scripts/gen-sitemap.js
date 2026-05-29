/* eslint-disable */
// Generates public/sitemap.xml from the routes + slugs in src/data.ts.
// Run with: pnpm sitemap   (also runs automatically before build)
const fs = require('fs');
const path = require('path');

const BASE = 'https://www.hotelnearhersheypark.com';
const root = path.join(__dirname, '..');
const data = fs.readFileSync(path.join(root, 'src', 'data.ts'), 'utf8');

// Pull slugs from a named array section of data.ts
function slugsBetween(startMarker, endMarker) {
  const start = data.indexOf(startMarker);
  const end = data.indexOf(endMarker, start);
  const section = data.slice(start, end === -1 ? undefined : end);
  return [...section.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
}

const roomSlugs = slugsBetween('export const ROOMS', 'export const getRoom');
const attractionSlugs = slugsBetween('export const ATTRACTIONS', 'export const getAttraction');

const staticRoutes = ['/', '/rooms', '/amenities', '/gallery', '/attractions', '/area-guide', '/location'];

const urls = [
  ...staticRoutes,
  ...roomSlugs.map((s) => `/rooms/${s}`),
  ...attractionSlugs.map((s) => `/attractions/${s}`),
];

const today = new Date().toISOString().split('T')[0];
const priority = (u) => (u === '/' ? '1.0' : u.split('/').length <= 2 ? '0.8' : '0.6');

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls
    .map(
      (u) =>
        `  <url>\n    <loc>${BASE}${u === '/' ? '/' : u}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority(u)}</priority>\n  </url>`
    )
    .join('\n') +
  '\n</urlset>\n';

fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml written with ${urls.length} URLs`);
