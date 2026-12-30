import content from '@/data/content.json';
import { cardSize, renderCard } from '@/lib/card';

export const alt = 'A service by Ibtasam Ahmad, independent AI software house';
export const size = cardSize;
export const contentType = 'image/png';

export default function ServiceCard({ params }: { params: { slug: string } }) {
  const s = content.services.find((x) => x.slug === params.slug);
  return renderCard(s?.title ?? content.site.tagline, 'Independent AI software house');
}
