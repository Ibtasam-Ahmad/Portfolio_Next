import content from '@/data/content.json';
import LiveFigure from '@/components/LiveFigure';

/** Simulations and code anyone can open on GitHub. */
export default function Physics() {
  const { physics } = content;
  return (
    <section id="physics" className="section physics" aria-labelledby="physics-heading">
      <div className="container">
        <div className="section-intro">
          <h2 id="physics-heading">{physics.heading}</h2>
          <p>{physics.intro}</p>
        </div>
        <ul className="figures">
          {physics.figures.map((f) => (
            <li key={f.title}>
              <LiveFigure sim={f.sim} title={f.title} image={f.image} alt={f.alt} />
              <h3><a href={f.href} target="_blank" rel="noopener noreferrer">{f.title}</a></h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
        <ul className="open-code">
          {physics.code.map((c) => (
            <li key={c.title}>
              <h3><a href={c.href} target="_blank" rel="noopener noreferrer">{c.title}</a></h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
