export const SITE = {
  name: 'Comfort Inn & Suites Hershey-Harrisburg',
  shortName: 'Comfort Inn Hershey-Harrisburg',
  baseUrl: 'https://www.hotelnearhersheypark.com',
  defaultImage:
    'https://images.trvl-media.com/lodging/2000000/1490000/1484300/1484241/6f790d11.jpg',
  locale: 'en_US',
  phone: '+1-717-652-0101',
};

/** Absolute URL for a site-relative path. */
export const abs = (path: string) =>
  `${SITE.baseUrl}${path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`}`;

/** BreadcrumbList JSON-LD from an ordered list of crumbs. */
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

/** ItemList JSON-LD linking to a set of pages. */
export const itemListLd = (name: string, entries: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  itemListElement: entries.map((e, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: e.name,
    url: abs(e.path),
  })),
});
