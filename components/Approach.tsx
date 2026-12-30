import content from '@/data/content.json';

export default function Approach() {
  const { approach } = content;

  return (
    <section id="approach" className="section" aria-labelledby="approach-heading">
      <div className="container">
        <div className="section-intro">
          <h2 id="approach-heading">{approach.heading}</h2>
          <p>{approach.intro}</p>
        </div>

        <h3 className="visually-hidden">{approach.aside.heading}</h3>
        <ol className="steps">
          {approach.aside.steps.map((s) => (
            <li key={s.n}>
              <h4>{s.label}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="principles">
          {approach.pillars.map((p) => (
            <div key={p.id} className="principle">
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <p className="principle-formula">
                <span className="math">{p.formula}</span>
                <span>{p.formulaCaption}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
