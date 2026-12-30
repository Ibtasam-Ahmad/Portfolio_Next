/*
  Line drawings of how each system works. Schematic: they show structure that
  is described in the copy, never measured data. Colours come from the CSS
  variables --art-line, --art-soft, --art-hot and --art-bg on `.art`.
*/
import LiveArt from '@/components/LiveArt';

/* Motion classes (see globals.css). A drawing at rest is always complete.
     m-draw  a line draws itself      m-pop   a shape appears
     m-drop  a shape lands from above m-wave  a sound bar moves
     m-run   a pulse travels a path   m-lit   a highlight comes and goes
   The last two are extra layers, hidden at rest. `at` sets when each one starts. */
const at = (seconds: number) => ({ animationDelay: `${r(seconds)}s` });

const r = (n: number) => Math.round(n * 10) / 10;

/** Speech-like bar heights. Fixed, so server and client render the same. */
const wave = (i: number) => 8 + 46 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37 + 0.4));

function Lines({ x, y, widths, gap = 14, hot, from }: { x: number; y: number; widths: number[]; gap?: number; hot?: number; from?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <path
          key={i}
          className={`${i === hot ? 'a-hot a-thick' : 'a-soft'}${from === undefined ? '' : ' m-draw'}`}
          style={from === undefined ? undefined : at(from + i * 0.25)}
          pathLength={from === undefined ? undefined : 1}
          d={`M${x} ${y + i * gap}h${w}`}
        />
      ))}
    </>
  );
}

/** Eight example scores. Schematic, like the rest of the drawing. */
const SCORE = [52, 60, 44, 56, 38, 58, 48, 62];

const PROJECTS: Record<number, { label: string; draw: () => React.ReactNode }> = {
  22: {
    label: 'One entry point receives every candidate status change and routes it to a CV request, a reminder, a rejection or a status update.',
    draw: () => (
      <>
        <text x="16" y="96">Status</text>
        <text x="16" y="116">change</text>
        <path className="a-hot a-thick" d="M16 132H150" />
        {['CV request', 'Reminder', 'Rejection', 'Status update'].map((t, i) => {
          const y = 36 + i * 64;
          return (
            <g key={t}>
              <path className="a-line" d={`M170 132C230 132 220 ${y} 286 ${y}`} />
              <path className="a-hot a-thick m-run" style={at(i * 1.75)} pathLength={1} d={`M16 132H150C230 132 220 ${y} 286 ${y}`} />
              <circle className="a-node" cx="292" cy={y} r="6" />
              <circle className="a-hot-fill m-lit" style={at(i * 1.75 + 1.2)} cx="292" cy={y} r="8" />
              <text x="310" y={y + 5}>{t}</text>
            </g>
          );
        })}
        <circle className="a-hot-fill" cx="160" cy="132" r="16" />
      </>
    ),
  },
  23: {
    label: 'Eight stages, each narrower than the last: leads, screening, ownership, valuation, signals, scoring, contacts and deal brief.',
    draw: () => (
      <>
        {['Leads', 'Screening', 'Ownership', 'Valuation', 'Signals', 'Scoring', 'Contacts', 'Deal brief'].map((t, i, all) => {
          const w = 420 - i * 40;
          const last = i === all.length - 1;
          return (
            <g key={t}>
              <rect className={last ? 'a-hot-fill' : 'a-line'} x={220 - w / 2} y={6 + i * 32} width={w} height="26" />
              {!last && <rect className="a-tint-fill m-lit" style={at(i * 0.7)} x={220 - w / 2} y={6 + i * 32} width={w} height="26" />}
              <text className={last ? 'a-on-hot' : undefined} x="220" y={24 + i * 32} textAnchor="middle">{t}</text>
            </g>
          );
        })}
      </>
    ),
  },
  13: {
    label: 'A voice recording becomes a structured clinical note, with dental terms corrected on the way.',
    draw: () => (
      <>
        {Array.from({ length: 19 }, (_, i) => (
          <path key={i} className="a-line a-thick m-wave" style={at(-(i * 0.37) % 1.1)} d={`M${18 + i * 9} ${r(122 - wave(i))}V${r(122 + wave(i))}`} />
        ))}
        <text x="14" y="222">Recording</text>
        <path className="a-hot a-thick" d="M198 122H244M234 112L244 122L234 132" />
        <path className="a-line" d="M264 20H398L424 46V240H264Z" />
        <Lines x={284} y={56} widths={[70, 112, 96]} from={0.6} />
        <Lines x={284} y={118} widths={[54, 118, 82]} hot={2} from={1.6} />
        <Lines x={284} y={180} widths={[62, 104, 116]} from={2.6} />
      </>
    ),
  },
  15: {
    label: 'Documents from seven insurers feed one side-by-side comparison sheet.',
    draw: () => (
      <>
        {['Canada Life', 'Sun Life', 'Desjardins', 'Empire Life', 'Manulife', 'RBC', 'Blue Cross'].map((t, i) => (
          <g key={t}>
            <text x="8" y={28 + i * 36}>{t}</text>
            <path className="a-soft" d={`M108 ${23 + i * 36}C160 ${23 + i * 36} 150 131 208 131`} />
            <path className="a-hot a-thick m-run" style={at(i * 0.6)} pathLength={1} d={`M108 ${23 + i * 36}C160 ${23 + i * 36} 150 131 208 131`} />
            <rect className="a-hot-fill m-pop" style={at(i * 0.6 + 1)} x={222 + i * 30} y="40" width="26" height="24" />
            {[0, 1, 2, 3, 4].map((j) => (
              <rect key={j} className="a-line m-pop" style={at(i * 0.6 + 1.1 + j * 0.1)} x={222 + i * 30} y={70 + j * 30} width="26" height="24" />
            ))}
          </g>
        ))}
      </>
    ),
  },
  14: {
    label: 'A resume is parsed, scored on eight dimensions and turned into a booked interview.',
    draw: () => {
      const oct = (rad: number) =>
        `M${Array.from({ length: 8 }, (_, i) => {
          const t = (i * Math.PI) / 4 - Math.PI / 8;
          return `${r(222 + rad * Math.cos(t))} ${r(116 + rad * Math.sin(t))}`;
        }).join('L')}Z`;
      return (
        <>
          <path className="a-line" d="M14 58H80L98 76V178H14Z" />
          <Lines x={28} y={86} widths={[34, 54, 48, 54, 30, 50]} from={0} />
          <path className="a-soft" d={oct(26)} />
          <path className="a-soft" d={oct(48)} />
          <path className="a-line a-thick" d={oct(70)} />
          {Array.from({ length: 8 }, (_, i) => {
            const t = (i * Math.PI) / 4 - Math.PI / 8;
            return <path key={i} className="a-hot a-thick m-draw" style={at(1.8 + i * 0.2)} pathLength={1} d={`M222 116L${r(222 + SCORE[i] * Math.cos(t))} ${r(116 + SCORE[i] * Math.sin(t))}`} />;
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const t = (i * Math.PI) / 4 - Math.PI / 8;
            return <circle key={i} className="a-node" cx={r(222 + 70 * Math.cos(t))} cy={r(116 + 70 * Math.sin(t))} r="5" />;
          })}
          <rect className="a-line" x="344" y="62" width="84" height="112" />
          <path className="a-line" d="M344 86H428M364 54V70M408 54V70" />
          {[0, 1, 2].flatMap((a) => [0, 1, 2].map((b) => (
            <rect key={`${a}${b}`} className={a === 1 && b === 1 ? 'a-hot-fill m-pop' : 'a-soft'} style={a === 1 && b === 1 ? at(4) : undefined} x={352 + a * 25} y={96 + b * 25} width="18" height="18" />
          )))}
          <path className="a-hot a-thick" d="M108 116H140M304 116H334" />
          <text x="56" y="226" textAnchor="middle">Resume</text>
          <text x="222" y="226" textAnchor="middle">8-part score</text>
          <text x="386" y="226" textAnchor="middle">Interview</text>
        </>
      );
    },
  },
};

export function ProjectArt({ id }: { id: number }) {
  const art = PROJECTS[id];
  if (!art) return null;
  return (
    <LiveArt>
      <svg className="art" viewBox="0 0 440 262" role="img" aria-label={art.label}>{art.draw()}</svg>
    </LiveArt>
  );
}

/* Each service gets one wordless drawing, used in the list and on its page. */
const SERVICES: Record<string, () => React.ReactNode> = {
  'rag-development': () => (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path className="a-page" d={`M${20 + i * 34} ${20 + i * 22}h92l22 22v112h-114Z`} />
        </g>
      ))}
      <Lines x={106} y={98} widths={[62, 82, 74, 82, 56]} gap={16} hot={2} from={0} />
      <path className="a-hot a-thick m-draw" style={at(1.6)} pathLength={1} d="M206 130H262" />
      <rect className="a-line" x="264" y="86" width="118" height="88" />
      <Lines x={280} y={110} widths={[84, 66]} gap={18} from={2.3} />
      <circle className="a-hot-fill m-pop" style={at(3)} cx="286" cy="152" r="6" />
      <path className="a-soft" d="M300 152h44" />
    </>
  ),
  'ai-agent-development': () => (
    <>
      <path className="a-line" d="M70 120L170 50M70 120L170 190M170 50L270 50M170 190L270 190M170 50L170 190" />
      <path className="a-hot a-thick" d="M70 120L170 50L270 120H352" />
      <path className="a-line" d="M170 190L270 120" />
      {['M70 120L170 50L270 120H352', 'M70 120L170 190L270 120H352', 'M70 120L170 190H270', 'M70 120L170 50H270'].map((d, i) => (
        <path key={d} className="a-signal a-heavy m-run" style={at(i * 1.75)} pathLength={1} d={d} />
      ))}
      {[[70, 120, 22], [170, 50, 16], [170, 190, 16], [270, 50, 12], [270, 190, 12]].map(([x, y, s]) => (
        <circle key={`${x}${y}`} className="a-node" cx={x} cy={y} r={s} />
      ))}
      <path className="a-hot-fill" d="M270 94L296 120L270 146L244 120Z" />
      <circle className="a-node" cx="364" cy="120" r="14" />
    </>
  ),
  'voicebot-and-chatbot-development': () => (
    <>
      {Array.from({ length: 17 }, (_, i) => (
        <path key={i} className="a-line a-thick m-wave" style={at(-(i * 0.37) % 1.1)} d={`M${22 + i * 10} ${r(120 - wave(i) * 1.2)}V${r(120 + wave(i) * 1.2)}`} />
      ))}
      <path className="a-page" d="M224 40H378V98H262L244 114V98H224Z" />
      <Lines x={242} y={62} widths={[112, 80]} gap={16} from={0.4} />
      <g className="m-pop" style={at(2)}>
        <path className="a-hot-fill" d="M224 136H378V194H360V210L342 194H224Z" />
        <path className="a-cut" d="M242 158h104M242 174h72" />
      </g>
    </>
  ),
  'ai-saas-development': () => (
    <>
      {[3, 2, 1, 0].map((i) => (
        <path key={i} className={i === 0 ? 'a-hot-fill m-drop' : 'a-page m-drop'} style={at((3 - i) * 0.6)} d={`M200 ${20 + i * 42}L350 ${64 + i * 42}L200 ${108 + i * 42}L50 ${64 + i * 42}Z`} />
      ))}
      <path className="a-cut m-drop" style={at(1.8)} d="M128 64L200 43L272 64M164 74L200 64" />
    </>
  ),
  'llm-fine-tuning': () => (
    <>
      {Array.from({ length: 36 }, (_, i) => (
        <rect key={i} className="a-soft" x={16 + (i % 6) * 26} y={42 + Math.floor(i / 6) * 26} width="22" height="22" />
      ))}
      {Array.from({ length: 36 }, (_, i) => (
        <rect key={i} className="a-tint-fill m-lit" style={at(2.6 + (i % 6) * 0.2 + Math.floor(i / 6) * 0.2)} x={16 + (i % 6) * 26} y={42 + Math.floor(i / 6) * 26} width="22" height="22" />
      ))}
      <path className="a-line a-thick" d="M194 118h24M206 106v24" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} className="a-hot-fill m-pop" style={at(i * 0.2)} x="240" y={42 + i * 26} width="22" height="22" />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <rect key={i} className="a-hot-fill m-pop" style={at(1.2 + i * 0.2)} x={284 + i * 26} y="107" width="22" height="22" />
      ))}
    </>
  ),
  'ai-deployment-and-mlops': () => (
    <>
      <path className="a-line" d="M16 104H372" />
      <path className="a-soft" d="M196 104C214 104 214 172 232 188" />
      {[36, 84, 132].map((x) => <circle key={x} className="a-node" cx={x} cy="104" r="11" />)}
      <path className="a-hot a-thick" d="M182 48V160" />
      <path className="a-line a-thick" d="M228 184L246 202M246 184L228 202" />
      {[236, 284, 332].map((x) => <circle key={x} className="a-hot-fill" cx={x} cy="104" r="11" />)}
      <path className="a-line" d="M362 94L372 104L362 114" />
      <path className="a-signal a-heavy m-run" pathLength={1} d="M16 104H372" />
      <path className="a-signal a-heavy m-run" style={at(3.5)} pathLength={1} d="M16 104H196C214 104 214 172 232 188" />
    </>
  ),
  'mobile-app-development': () => (
    <>
      <rect className="a-page a-thick" x="60" y="12" width="118" height="216" rx="18" />
      <circle className="a-line a-thick" cx="119" cy="92" r="17" />
      <path className="a-soft" d="M119 66C141 66 150 98 150 128C150 158 137 182 119 182C101 182 88 158 88 128C88 98 97 66 119 66Z" />
      <path className="a-hot a-heavy m-run" pathLength={1} d="M119 66C141 66 150 98 150 128C150 158 137 182 119 182C101 182 88 158 88 128C88 98 97 66 119 66Z" />
      <circle className="a-hot-fill" cx="119" cy="66" r="6" />
      <rect className="a-page a-thick" x="222" y="12" width="118" height="216" rx="18" />
      <path className="a-line a-thick m-draw" style={at(0.4)} pathLength={1} d="M281 150V62" />
      {[128, 106, 84].map((y, i) => (
        <path key={y} className="a-line m-pop" style={at(1.2 + i * 0.6)} d={`M281 ${y}q${i % 2 ? -10 : 10} -16 ${i % 2 ? -30 : 30} -10q${i % 2 ? 8 : -8} 16 ${i % 2 ? 30 : -30} 10`} />
      ))}
      <circle className="a-hot-fill m-pop" style={at(3)} cx="281" cy="54" r="13" />
      {[240, 270, 300].map((x) => <rect key={x} className="a-soft" x={x} y="182" width="22" height="22" />)}
    </>
  ),
};

export function ServiceArt({ slug }: { slug: string }) {
  const draw = SERVICES[slug];
  if (!draw) return null;
  return (
    <LiveArt>
      <svg className="art art-service" viewBox="0 0 400 240" aria-hidden="true">{draw()}</svg>
    </LiveArt>
  );
}

/* One wordless drawing for each group of projects. */
const GROUPS: Record<string, () => React.ReactNode> = {
  care: () => (
    <>
      <path className="a-soft" d="M12 120H92L112 84L138 172L164 48L188 144L202 120H388" />
      <path className="a-hot a-thick m-draw" pathLength={1} d="M12 120H92L112 84L138 172L164 48L188 144L202 120H262" />
      <circle className="a-page" cx="318" cy="120" r="50" />
      <path className="a-hot-fill m-pop" style={at(1)} d="M310 90h16v22h22v16h-22v22h-16v-22h-22v-16h22Z" />
    </>
  ),
  calls: () => (
    <>
      <path className="a-line a-thick" d="M40 74C36 122 74 166 124 168L138 142L112 126L98 136C86 130 76 118 72 106L84 94L70 66Z" />
      {[0, 1, 2].map((i) => (
        <path key={i} className="a-soft a-thick m-pop" style={at(i * 0.35)} d={`M${108 + i * 4} ${84 - i * 15}A${26 + i * 17} ${26 + i * 17} 0 0 1 ${130 + i * 15} ${106 - i * 3}`} />
      ))}
      <g className="m-pop" style={at(1.6)}>
        <path className="a-page" d="M214 34H372V90H248L232 106V90H214Z" />
        <path className="a-soft" d="M232 54h112M232 70h72" />
      </g>
      <g className="m-pop" style={at(2.8)}>
        <path className="a-hot-fill" d="M214 128H372V184H354V200L338 184H214Z" />
        <path className="a-cut" d="M232 148h104M232 164h66" />
      </g>
    </>
  ),
  office: () => (
    <>
      <rect className="a-page" x="96" y="14" width="208" height="212" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect className="a-line" x="118" y={34 + i * 48} width="26" height="26" />
          <path className="a-soft" d={`M162 ${47 + i * 48}h${[112, 88, 118, 74][i]}`} />
          <path className="a-hot a-heavy m-draw" style={at(0.3 + i * 0.8)} pathLength={1} d={`M122 ${47 + i * 48}l8 8l16 -20`} />
        </g>
      ))}
    </>
  ),
  shops: () => (
    <>
      <path className="a-line a-thick" d="M16 82H222M16 152H222M16 222H222M16 20V222M222 20V222" />
      {[[30, 46, 34], [74, 34, 46], [130, 50, 30], [30, 106, 44], [84, 118, 32], [176, 112, 38], [30, 184, 36], [128, 176, 44], [182, 188, 32]].map(([x, y, h], i) => (
        <rect key={i} className="a-line m-pop" style={at(i * 0.2)} x={x} y={y} width="34" height={h} />
      ))}
      <rect className="a-hot-fill m-drop" style={at(2.2)} x="130" y="112" width="34" height="38" />
      <rect className="a-page" x="258" y="42" width="128" height="156" />
      {[0, 1, 2, 3].map((i) => <path key={i} className="a-soft" d={`M274 ${72 + i * 32}h52`} />)}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} className={`${i === 2 ? 'a-hot a-heavy' : 'a-line a-thick'} m-draw`} style={at(2.8 + i * 0.4)} pathLength={1} d={`M344 ${72 + i * 32}h26`} />
      ))}
    </>
  ),
  documents: () => (
    <>
      <path className="a-page" d="M60 12H206L236 42V228H60Z" />
      <Lines x={82} y={58} widths={[92, 130, 118, 126, 84, 122, 104]} gap={24} hot={3} from={0} />
      <path className="a-hot a-thick m-draw" style={at(2.2)} pathLength={1} d="M250 130H290" />
      <circle className="a-page a-thick" cx="334" cy="118" r="36" />
      <path className="a-line a-heavy" d="M360 146L386 174" />
      <path className="a-hot a-heavy m-draw" style={at(2.8)} pathLength={1} d="M316 118h36" />
    </>
  ),
  finance: () => (
    <>
      <path className="a-line" d="M24 20V214H384" />
      {[62, 48, 84, 70, 104, 92, 132].map((h, i) => (
        <rect key={i} className="a-soft m-pop" style={at(i * 0.2)} x={44 + i * 48} y={214 - h} width="28" height={h} />
      ))}
      <path className="a-hot a-thick m-draw" style={at(1.6)} pathLength={1} d="M58 132L106 146L154 108L202 118L250 80L298 88L346 44" />
      <circle className="a-hot-fill m-pop" style={at(2.4)} cx="346" cy="44" r="9" />
    </>
  ),
  apps: () => (
    <>
      <rect className="a-page" x="24" y="24" width="352" height="192" />
      <path className="a-line" d="M24 58H376" />
      {[44, 62, 80].map((x) => <circle key={x} className="a-soft" cx={x} cy="41" r="5" />)}
      {[210, 150, 256].map((w, i) => (
        <g key={w}>
          <circle className="a-line" cx="62" cy={92 + i * 42} r="12" />
          <path className="a-soft a-heavy" d={`M94 ${92 + i * 42}H350`} />
          <path className="a-hot a-heavy m-draw" style={at(0.4 + i * 0.8)} pathLength={1} d={`M94 ${92 + i * 42}h${w}`} />
        </g>
      ))}
    </>
  ),
  security: () => (
    <>
      <path className="a-line a-thick" d="M110 18L186 44V116C186 168 152 204 110 224C68 204 34 168 34 116V44Z" />
      <path className="a-hot a-heavy m-draw" style={at(0.4)} pathLength={1} d="M78 118L102 144L146 90" />
      <path className="a-soft a-thick" d="M238 70V46H262M352 46H376V70M376 170V194H352M262 194H238V170" />
      <circle className="a-line" cx="307" cy="96" r="16" />
      <path className="a-line" d="M276 172C276 138 290 124 307 124C324 124 338 138 338 172" />
      <rect className="a-hot a-thick m-pop" style={at(2)} x="262" y="68" width="90" height="112" />
    </>
  ),
};

export function GroupArt({ name }: { name: string }) {
  const draw = GROUPS[name];
  if (!draw) return null;
  return (
    <LiveArt>
      <svg className="art art-group" viewBox="0 0 400 240" aria-hidden="true">{draw()}</svg>
    </LiveArt>
  );
}
