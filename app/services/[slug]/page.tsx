import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import content from '@/data/content.json';
import Header from '@/components/Header';
import Contact from '@/components/Contact';
import { ServiceArt } from '@/components/Art';
import { ArtToggle } from '@/components/LiveArt';
import MobileDemos from '@/components/MobileDemos';
import { serviceJsonLd } from '@/lib/seo';

type Props = { params: { slug: string } };

export const dynamicParams = false;

const find = (slug: string) => content.services.find((s) => s.slug === slug);

export function generateStaticParams() {
  return content.services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = find(params.slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: s.metaTitle, description: s.metaDescription, siteName: content.site.name },
    twitter: { card: 'summary_large_image', title: s.metaTitle, description: s.metaDescription },
  };
}

export default function ServicePage({ params }: Props) {
  const s = find(params.slug);
  if (!s) notFound();
  const projects = s.projects.flatMap((id) => content.projects.filter((p) => p.id === id));

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(s)).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main id="main">
        <section className="page-head">
          <div className="container page-head-grid">
            <div>
            <nav aria-label="Breadcrumb"><Link href="/#services">All services</Link></nav>
            <h1>{s.title}</h1>
            <p>{s.lead}</p>
            <a href="#contact" className="btn btn-signal">Discuss a project</a>
            </div>
            <div>
              <ServiceArt slug={s.slug} />
              <ArtToggle />
            </div>
          </div>
        </section>

        <div className="section container service-body">
          {s.sections.map(([heading, body]) => (
            <section key={heading} className="split">
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>

        {s.slug === 'mobile-app-development' && (
          <section className="section container mobile-row" aria-labelledby="demos-heading">
            <div>
              <h2 id="demos-heading">{content.mobileDemos.heading}</h2>
              <p>{content.mobileDemos.intro}</p>
            </div>
            <MobileDemos />
          </section>
        )}

        <section className="section section-tint" aria-labelledby="related-heading">
          <div className="container split">
            <h2 id="related-heading">Built before</h2>
            <ul className="related">
              {projects.map((p) => (
                <li key={p.id}>
                  <h3>{p.title}</h3>
                  <p>{p.solution}.</p>
                  <p className="related-result">{p.impact}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section container" aria-labelledby="other-heading">
          <div className="split">
            <h2 id="other-heading">Other services</h2>
            <ul className="other-services">
              {content.services.filter((o) => o.slug !== s.slug).map((o) => (
                <li key={o.slug}><Link href={`/services/${o.slug}`}>{o.title}</Link></li>
              ))}
            </ul>
          </div>
        </section>
        <Contact />
      </main>
    </>
  );
}
