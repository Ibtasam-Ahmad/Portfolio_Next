import content from '@/data/content.json';

/** The positioning, made concrete: each job a software house staffs separately. */
export default function Departments() {
  const { house } = content;
  return (
    <section id="house" className="section" aria-labelledby="house-heading">
      <div className="container split">
        <div className="house-intro">
          <h2 id="house-heading">{house.heading}</h2>
          <p className="resume-text">{house.intro}</p>
        </div>
        <dl className="departments">
          {house.departments.map((d) => (
            <div key={d.name}>
              <dt>{d.name}</dt>
              <dd>{d.does}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
