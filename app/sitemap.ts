import type { MetadataRoute } from 'next';
import content from '@/data/content.json';
import { absolute } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: absolute(), lastModified },
    ...content.services.map((s) => ({ url: absolute(`services/${s.slug}`), lastModified })),
  ];
}
