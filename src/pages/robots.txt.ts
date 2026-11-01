import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  const sitemapPath = `${import.meta.env.BASE_URL}sitemap-index.xml`.replace(/\/{2,}/g, '/');
  if (site) lines.push(`Sitemap: ${new URL(sitemapPath, site).toString()}`);

  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
