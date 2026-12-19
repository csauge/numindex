import type { APIRoute } from 'astro';
import { supabase } from '../lib/supabase/client';

export const prerender = false;

const SITE = 'https://numindex.org';

export const GET: APIRoute = async () => {
  const { data } = supabase
    ? await supabase.from('resources').select('id, updated_at')
    : { data: [] };

  const urls = (data || []).flatMap(({ id, updated_at }) =>
    ['fr', 'en'].map((l) => {
      const lastmod = updated_at ? `<lastmod>${new Date(updated_at).toISOString()}</lastmod>` : '';
      return `<url><loc>${SITE}/${l}/resource/${id}</loc>${lastmod}</url>`;
    })
  );

  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' },
  });
};
