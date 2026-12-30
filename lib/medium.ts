import content from '@/data/content.json';

type SavedPost = (typeof content.blog)[number];
export type Post = Omit<SavedPost, 'explain'> & { explain?: { art: string; steps: string[]; point: string } };

const FEED = 'https://medium.com/feed/@shibtasam';
const DAY = 60 * 60 * 24;
const EXCERPT = 140;

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all)
    .replace(/\s+/g, ' ')
    .replace(/ ([,.:;!?])/g, '$1')
    .trim();

/** Medium ends every article link with the same id, even if the title changes. */
const articleId = (link: string) => link.split('?')[0].match(/-([0-9a-f]{8,})$/)?.[1];

function shorten(text: string) {
  if (text.length <= EXCERPT) return text;
  return `${text.slice(0, EXCERPT).replace(/\s+\S*$/, '').replace(/[,.:;]$/, '')}...`;
}

/** Articles in the feed that content.json does not have yet, newest first. */
export function newPosts(xml: string, saved: Post[]): Post[] {
  const known = new Set(saved.map((p) => articleId(p.link)));
  return xml
    .split('<item>')
    .slice(1)
    .flatMap((item, i) => {
      const tag = (name: string) =>
        item.match(new RegExp(`<${name}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${name}>`))?.[1] ?? '';
      const link = tag('link').split('?')[0];
      const date = new Date(tag('pubDate'));
      const id = articleId(link);
      const title = plain(tag('title'));
      if (!id || known.has(id) || !title || Number.isNaN(date.getTime()) || !link.startsWith('https://medium.com/')) return [];
      return [{
        id: 1000 + i,
        title,
        category: 'AI',
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
        datePublished: date.toISOString().slice(0, 10),
        excerpt: shorten(plain(tag('content:encoded').match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '')),
        link,
      }];
    });
}

/** Saved articles plus anything new on Medium, checked once a day. If Medium
 *  can't be reached the saved list is shown on its own. */
export async function getPosts(): Promise<Post[]> {
  const saved: Post[] = content.blog;
  try {
    const res = await fetch(FEED, { next: { revalidate: DAY }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return saved;
    return [...newPosts(await res.text(), saved), ...saved];
  } catch {
    return saved;
  }
}
