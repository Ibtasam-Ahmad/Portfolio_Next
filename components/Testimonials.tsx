import content from '@/data/content.json';

/**
 * Marked up as <figure>/<blockquote>/<cite>, and deliberately not emitted as
 * schema.org Review data: visitors cannot verify these on the page, so the
 * LinkedIn link is offered instead.
 */
export default function Testimonials() {
  const copy = content.sections.testimonials;

  return (
    <section id="testimonials" className="section section-tint" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="section-intro">
          <h2 id="testimonials-heading">{copy.heading}</h2>
          <p>{copy.intro}</p>
        </div>
        <div className="quotes">
          {content.testimonials.map((t) => (
            <figure key={t.id}>
              <blockquote><p>{t.content}</p></blockquote>
              <figcaption>
                <cite>{t.name}</cite>
                <span>{t.role}, {t.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <a className="text-link" href={copy.verify.href} target="_blank" rel="noopener noreferrer">
          {copy.verify.label}
        </a>
      </div>
    </section>
  );
}
