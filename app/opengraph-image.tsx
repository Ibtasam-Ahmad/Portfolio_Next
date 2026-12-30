import content from '@/data/content.json';
import { cardSize, renderCard } from '@/lib/card';

export const alt = content.site.ogImageAlt;
export const size = cardSize;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return renderCard(content.site.tagline, 'RAG systems, AI agents, voicebots and full SaaS products');
}
