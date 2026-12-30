import content from '@/data/content.json';
import { GroupArt, ProjectArt } from '@/components/Art';
import { ArtToggle } from '@/components/LiveArt';
import TechChip from '@/components/TechChip';

type Project = (typeof content.projects)[number] & {
  link?: string;
  access?: string;
  period?: string;
  highlights?: string[];
};

/** "65% faster claims" → "65%" + "faster claims"; "1,200 accounts scored" → "1,200" + rest. */
function splitImpact(impact: string) {
  const m = impact.match(/^(\d[\d,]*(?:%|x)?)\s+(.*)$/);
  return m ? { figure: m[1], rest: m[2] } : { figure: '', rest: impact };
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="highlights">
      {items.map((h) => <li key={h}>{h}</li>)}
    </ul>
  );
}

function Detail({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <>
      {project.period && <p className="case-period">{project.period}</p>}
      <div className="case-body">
        <div>
          <h4>The problem</h4>
          <p>{project.problem}.</p>
        </div>
        <div>
          <h4>What I built</h4>
          <p>{project.solution}.</p>
        </div>
      </div>
      {project.highlights &&
        (featured ? (
          <details className="case-more">
            <summary>What went into it</summary>
            <Highlights items={project.highlights} />
          </details>
        ) : (
          <Highlights items={project.highlights} />
        ))}
      <p className="tech-line">
        {project.tags.map((t) => <TechChip key={t} label={t} />)}
      </p>
      {project.link && (
        <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">View the code</a>
      )}
      {project.access && <p className="case-access">{project.access}</p>}
    </>
  );
}

export default function Projects() {
  const copy = content.sections.projects;
  const featured = copy.featured
    .map((id) => content.projects.find((p) => p.id === id) as Project | undefined)
    .filter((p): p is Project => Boolean(p));
  const groups = copy.groups.map((g) => ({
    ...g,
    projects: g.ids.map((id) => content.projects.find((p) => p.id === id) as Project | undefined).filter((p): p is Project => Boolean(p)),
  }));

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-intro">
          <h2 id="work-heading">{copy.heading}</h2>
          <p>{copy.intro}</p>
          <ArtToggle />
        </div>

        {featured.map((p) => {
          const { figure, rest: claim } = splitImpact(p.impact);
          return (
            <article key={p.id} className="case">
              <div>
                <p className="case-result">
                  <strong>{figure}</strong>
                  <span>{claim}</span>
                </p>
                <ProjectArt id={p.id} />
              </div>
              <div>
                <h3>{p.title}</h3>
                <p className="case-hook">{p.hook}</p>
                <Detail project={p} featured />
              </div>
            </article>
          );
        })}

        <h3 className="more-heading">{copy.moreHeading}</h3>
        {groups.map((g) => (
          <div key={g.title} className="more-group">
            <div>
              <h4>{g.title}</h4>
              <a className="text-link" href="#contact">{g.ask}</a>
              <GroupArt name={g.art} />
            </div>
            <div className="more-list">
              {g.projects.map((p) => (
                <details key={p.id}>
                  <summary>
                    <span className="more-hook">{p.hook}</span>
                    <span className="more-title">{p.title}</span>
                  </summary>
                  <div className="more-detail">
                    <p className="more-result">{p.impact}.</p>
                    <Detail project={p} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="invite">
          <h3>{copy.invite.heading}</h3>
          <div>
            <p>{copy.invite.text}</p>
            <div className="invite-actions">
              <a href="#contact" className="btn btn-primary">{copy.invite.cta}</a>
              <a href={content.contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className="text-link">{content.contact.whatsapp.label}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
