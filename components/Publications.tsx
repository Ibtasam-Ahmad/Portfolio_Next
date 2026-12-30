import content from '@/data/content.json';

export default function Publications() {
  const copy = content.sections.publications;

  return (
    <section id="publications" className="section section-tint" aria-labelledby="publications-heading">
      <div className="container split">
        <div>
          <h2 id="publications-heading">{copy.heading}</h2>
          <p className="resume-text">{copy.intro}</p>
        </div>
        <div>
          {content.publications.map((p) => (
            <article key={p.id} className="paper">
              <h3>{p.title}</h3>
              <p>{p.authorList.join(', ')}</p>
              <p>{p.venue}, {p.year}</p>
              <a className="text-link" href={p.link} target="_blank" rel="noopener noreferrer">Read the paper</a>
            </article>
          ))}
          <article className="paper talk">
            <h3>{copy.talk.title}</h3>
            <p>{copy.talk.venue}</p>
            <p>{copy.talk.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
