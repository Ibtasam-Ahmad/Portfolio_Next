import Image from 'next/image';
import content from '@/data/content.json';

/** The verifiable Microsoft badge, directly under the hero. */
export default function Certified() {
  const { strip } = content.sections.certifications;
  const badge = content.certifications.find((c) => 'link' in c && c.link);
  if (!badge) return null;

  return (
    <section className="certified" aria-labelledby="certified-heading">
      <div className="container certified-row">
        <Image src="/azure-ai-fundamentals.png" alt={strip.badgeAlt} width={132} height={132} />
        <div>
          <h2 id="certified-heading">{strip.title}</h2>
          <p>{strip.text}</p>
          <div className="certified-links">
            <a className="text-link" href={badge.link} target="_blank" rel="noopener noreferrer">{strip.verify}</a>
            <a className="text-link" href="#certificates">{strip.all}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
