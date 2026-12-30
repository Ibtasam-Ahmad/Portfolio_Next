import { techLink } from '@/lib/techLinks';

/**
 * A technology name: a link to its official site when one is known
 * (lib/techLinks.ts), plain text when it is not.
 */
export default function TechChip({ label }: { label: string }) {
  const href = techLink(label);
  if (!href) return <span className="tech">{label}</span>;
  return (
    <a className="tech" href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}
