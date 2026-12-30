import content from '@/data/content.json';
import CountingApp from '@/components/CountingApp';
import OrbitGame from '@/components/OrbitGame';

/** Two small demos that run in the page. They are not client work. */
export default function MobileDemos() {
  const { game, kids } = content.mobileDemos;
  return (
    <div className="phones">
      <figure>
        <div className="phone"><OrbitGame /></div>
        <figcaption><strong>{game.title}</strong> {game.text}</figcaption>
      </figure>
      <figure>
        <div className="phone"><CountingApp /></div>
        <figcaption><strong>{kids.title}</strong> {kids.text}</figcaption>
      </figure>
    </div>
  );
}
