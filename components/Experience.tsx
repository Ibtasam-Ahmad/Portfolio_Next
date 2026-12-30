import content from '@/data/content.json';

export default function Experience() {
  const { experience } = content;
  const copy = content.sections.experience;

  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-intro">
          <h2 id="experience-heading">{copy.heading}</h2>
          <p>{copy.intro}</p>
        </div>

        <ol className="roles">
          {experience.map((e) => (
            <li key={e.id} className="split">
              <p className="role-when">
                {e.period}
                <span>{e.location}</span>
              </p>
              <div>
                <h3>{e.role}</h3>
                <p className="role-company">{e.company}</p>
                {e.description.length > 0 && (
                  <ul>
                    {e.description.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
