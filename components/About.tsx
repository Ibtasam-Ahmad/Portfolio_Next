import Image from 'next/image';
import content from '@/data/content.json';
import TechChip from '@/components/TechChip';

export default function About() {
  const { about } = content;

  return (
    <section id="about" className="section section-tint" aria-labelledby="about-heading">
      <div className="container">
        <div className="split">
          <div>
            <h2 id="about-heading">{about.heading}</h2>
            <Image className="portrait" src="/ibtasam-ahmad.jpg" alt={about.photoAlt} width={388} height={388} />
          </div>
          <div className="prose">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>

        <div className="stack">
          <h3>{about.skillsHeading}</h3>
          <dl>
            {about.skillGroups.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd className="tech-line">
                  {g.skills.map((s) => <TechChip key={s} label={s} />)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
