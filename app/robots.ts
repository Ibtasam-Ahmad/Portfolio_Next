import type { MetadataRoute } from 'next';
import { SITE_URL, absolute } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        /* Never disallow /_next/: it serves the CSS and JS, and Google needs
           both to render the page it is ranking. */
      },
    ],
    sitemap: absolute('sitemap.xml'),
    host: SITE_URL,
  };
}
