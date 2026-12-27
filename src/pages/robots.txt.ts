import type { APIRoute } from 'astro';
import { getCanonicalBase } from '../i18n/config';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = getCanonicalBase(site);
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
