import content from '@/data/content.json';
import Explainer from '@/components/Explainer';
import { getPosts } from '@/lib/medium';

export default async function Blog() {
  const copy = content.sections.blog;
  const posts = await getPosts();

  return (
    <section id="blog" className="section section-tint" aria-labelledby="blog-heading">
      <div className="container">
        <div className="section-intro">
          <h2 id="blog-heading">{copy.heading}</h2>
          <p>{copy.intro}</p>
        </div>
        {posts.map((post) => post.explain && (
          <article key={post.id} className="lesson">
            <h3><a href={post.link} target="_blank" rel="noopener noreferrer">{post.title}</a></h3>
            <p>{post.explain.point}</p>
            <Explainer art={post.explain.art} title={post.title} steps={post.explain.steps} />
          </article>
        ))}
        <h3 className="more-heading">{copy.moreHeading}</h3>
        <ul className="articles">
          {posts.filter((post) => !post.explain).map((post) => (
            <li key={post.id}>
              <a href={post.link} target="_blank" rel="noopener noreferrer">
                <h4>{post.title}</h4>
                <p>{post.excerpt}</p>
                <time dateTime={post.datePublished}>{post.date}</time>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
