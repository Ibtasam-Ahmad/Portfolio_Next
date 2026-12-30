import content from '@/data/content.json';
import Certifications from '@/components/Certifications';

export default function Resume() {
  const { resume } = content;
  const copy = content.sections.resume;

  return (
    <section id="resume" className="section" aria-labelledby="resume-heading">
      <div className="container">
        <div className="split">
          <div>
            <h2 id="resume-heading">{copy.heading}</h2>
            <p className="resume-text">{copy.intro}</p>
            <a href={resume.downloadLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {copy.cta}
            </a>
          </div>
          <div>
            <h3 className="list-heading">{copy.educationHeading}</h3>
            {resume.education.map((e) => (
              <div key={e.id} className="education">
                <h4>{e.degree}</h4>
                <p>{e.school}, {e.period}</p>
                <p>{e.note}</p>
              </div>
            ))}
          </div>
        </div>
        <Certifications />
      </div>
    </section>
  );
}
