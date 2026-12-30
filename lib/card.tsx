import { readFileSync } from 'fs';
import { join } from 'path';
import { ImageResponse } from 'next/og';
import { contour, descend, sampleField } from '@/lib/lossField';

/*
  The link-preview card: the hero's plot, drawn once at 1200 by 630.
  Satori supports flexbox only, and any element with more than one child must
  declare `display: flex` or the build fails.
*/

export const cardSize = { width: 1200, height: 630 };
const { width: W, height: H } = cardSize;

function plot() {
  const [cols, rows, levels] = [96, 50, 22];
  const field = sampleField(cols, rows);
  const min = field.reduce((a, b) => Math.min(a, b), Infinity);
  const max = field.reduce((a, b) => Math.max(a, b), -Infinity);
  const rings = Array.from({ length: levels }, (_, i) => {
    const s = contour(min + ((max - min) * (i + 0.6)) / levels, cols, rows, field);
    let d = '';
    for (let k = 0; k < s.length; k += 4) {
      d += `M${(s[k] * W).toFixed(1)} ${(s[k + 1] * H).toFixed(1)}L${(s[k + 2] * W).toFixed(1)} ${(s[k + 3] * H).toFixed(1)}`;
    }
    return { d, o: 0.75 - (0.5 * i) / levels };
  });
  const path = descend({ x: 0.76, y: 0.13 }).map((p) => [p.x * W, p.y * H]);
  return { rings, path };
}

export function renderCard(title: string, line: string) {
  const { rings, path } = plot();
  const end = path[path.length - 1];
  const font = readFileSync(join(process.cwd(), 'app/fonts/archivo-card.ttf'));

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', backgroundColor: '#15269b', fontFamily: 'Archivo', color: '#ffffff' }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', top: 0, left: 0 }}>
          {rings.map((g, i) => <path key={i} d={g.d} stroke="#becbff" strokeOpacity={g.o} strokeWidth={i % 5 === 0 ? 2.2 : 1.2} fill="none" />)}
          <path d={`M${path.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`} stroke="#ffb224" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={end[0]} cy={end[1]} r={11} fill="#ffb224" />
        </svg>
        <div style={{ position: 'absolute', top: 0, left: 0, width: 900, height: H, display: 'flex', backgroundImage: 'linear-gradient(90deg, #15269b 55%, rgba(21, 38, 155, 0))' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 860, height: '100%', padding: '64px 0 64px 72px' }}>
          <div style={{ display: 'flex', fontSize: 34 }}>Ibtasam Ahmad</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 78, lineHeight: 1.02, letterSpacing: -2.5 }}>{title}</div>
            <div style={{ display: 'flex', marginTop: 28, fontSize: 29, lineHeight: 1.35, color: '#d3daff' }}>{line}</div>
          </div>
        </div>
      </div>
    ),
    { ...cardSize, fonts: [{ name: 'Archivo', data: font, style: 'normal', weight: 700 }] }
  );
}
