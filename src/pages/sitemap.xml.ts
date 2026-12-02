// Builds /sitemap.xml automatically from every page in src/pages.
const pageFiles = import.meta.glob('./**/*.astro');

export function GET({ site }: { site: URL }) {
  const paths = Object.keys(pageFiles)
    .map((file) => {
      // './index.astro' -> '/', './startups/gateease/index.astro' -> '/startups/gateease/'
      const route = file
        .replace(/^\./, '')
        .replace(/\.astro$/, '')
        .replace(/\/index$/, '/');
      return route.endsWith('/') ? route : `${route}/`;
    })
    .filter((route) => !route.includes('404'))
    .sort();

  const urls = paths
    .map((route) => `  <url><loc>${new URL(route, site).href}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
