import type { APIRoute } from 'astro';
import { kategorien } from '../data/site';
import { url } from '../lib/url';

const seiten = ['/', '/vita', '/galerie', ...kategorien.map((k) => `/galerie/${k.slug}`), '/ausstellungen', '/kontakt', '/impressum', '/datenschutz'];

export const GET: APIRoute = ({ site }) => {
  const eintraege = seiten.map((s) => `  <url><loc>${new URL(url(s), site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${eintraege}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml' } },
  );
};
