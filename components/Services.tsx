import Link from 'next/link';
import { ServiceArt } from '@/components/Art';
import { ArtToggle } from '@/components/LiveArt';
import MobileDemos from '@/components/MobileDemos';
import content from '@/data/content.json';

export default function Services() {
  const { services } = content;
  const copy = content.sections.services;
  // The mobile service gets its own row, with demos to play.
  const mobile = services.find((s) => s.slug === 'mobile-app-development');

  return (
    <section id="services" className="section section-tint" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-intro">
          <h2 id="services-heading">{copy.heading}</h2>
          <p>{copy.intro}</p>
          <ArtToggle />
        </div>

        <ul className="service-list">
          {services.filter((s) => s !== mobile).map((s) => (
            <li key={s.id}>
              <ServiceArt slug={s.slug} />
              <h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ul>

        {mobile && (
          <div className="mobile-row">
            <div>
              <h3><Link href={`/services/${mobile.slug}`}>{mobile.title}</Link></h3>
              <p>{mobile.description}</p>
              <p>{content.mobileDemos.intro}</p>
            </div>
            <MobileDemos />
          </div>
        )}

        <div className="included">
          <h3>{copy.aside.heading}</h3>
          <ul>
            {copy.aside.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="text-link" href={copy.aside.cta.href}>{copy.aside.cta.label}</a>
        </div>
      </div>
    </section>
  );
}
