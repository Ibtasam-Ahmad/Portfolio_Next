import content from '@/data/content.json';

type Certificate = (typeof content.certifications)[number] & { link?: string };

const certificates: Certificate[] = content.certifications;
const copy = content.sections.certifications;

function List({ group }: { group: string }) {
  return (
    <ul className="cert-list">
      {certificates.filter((c) => c.group === group).map((c) => (
        <li key={c.id}>
          <h4>{c.title}</h4>
          <p>{c.issuer}, {c.year}</p>
          {c.link && (
            <a className="text-link" href={c.link} target="_blank" rel="noopener noreferrer" aria-label={`${copy.verify}: ${c.title}`}>
              {copy.verify}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Strongest certificates first, the rest by area. Rendered inside the Resume section. */
export default function Certifications() {
  return (
    <div id="certificates" className="certificates">
      <div className="cert-head">
        <h3>{copy.heading}</h3>
        <p>{copy.intro}</p>
      </div>
      <List group="main" />
      {copy.groups.map((g) => (
        <details key={g.key} className="cert-more">
          <summary>{g.label} ({certificates.filter((c) => c.group === g.key).length})</summary>
          <List group={g.key} />
        </details>
      ))}
    </div>
  );
}
