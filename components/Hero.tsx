import content from '@/data/content.json';
import DescentField from '@/components/DescentField';

export default function Hero() {
  const { hero } = content;

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <DescentField label={hero.fieldAction} />
      <div className="container hero-inner">
        {/* One h1, name included: the page's primary heading for search and
            for a screen reader's heading list. */}
        <h1 id="hero-heading">
          <span className="hero-name">{hero.name}, {hero.role}</span>
          <span className="hero-line">{hero.headlineLine1}</span>
          <span className="hero-line">{hero.headlineLine2}</span>
        </h1>
        <p className="hero-text">{hero.paragraph}</p>
        <div className="hero-actions">
          <a href={hero.primaryCta.href} className="btn btn-signal">{hero.primaryCta.label}</a>
          <a href={hero.secondaryCta.href} className="btn btn-on-field">{hero.secondaryCta.label}</a>
        </div>
        <dl className="hero-facts">
          {hero.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.number}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
