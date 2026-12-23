// Illustrations vectorielles maison, aux couleurs du logo.
// À remplacer par les rendus 3D et photos drone dès qu'ils existent.
// Lumière : elle vient de la gauche, la face droite des volumes est dans l'ombre.

type Kind = 'hero' | 'lake' | 'port' | 'plain'

function Tower({ x, y, w, h, i = 0 }: { x: number; y: number; w: number; h: number; i?: number }) {
  const s = w * 0.42
  const cols = Math.max(3, Math.round(w / 20))
  const rows = Math.floor((h - 34) / 22)
  const cw = (w - 16) / cols
  return (
    <g className="grow" style={{ animationDelay: `${0.15 + i * 0.09}s` }}>
      <path d={`M${x + w} ${y - h} l${s} ${s * 0.45} V${y} H${x + w}Z`} fill="var(--navy-800)" />
      <rect x={x} y={y - h} width={w} height={h} fill="var(--ivory)" />
      <rect x={x} y={y - h} width={w} height="8" fill="var(--gold-500)" />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <rect
            key={`${r}-${c}`} x={x + 8 + c * cw + 2} y={y - h + 20 + r * 22} width={cw - 4} height="13"
            fill={(r * 5 + c * 3 + i) % 7 === 0 ? 'var(--gold-300)' : 'var(--navy-600)'}
          />
        )),
      )}
      {Array.from({ length: rows }, (_, r) => (
        <path key={r} d={`M${x + w + 5} ${y - h + 24 + r * 22} l${s - 10} ${(s - 10) * 0.45}`} stroke="var(--navy-600)" strokeWidth="5" />
      ))}
    </g>
  )
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q-6 -45 6 -88" stroke="#6b4a2b" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g fill="#2f7d5b">
        <path d="M6 -88 Q-22 -112 -46 -84 Q-20 -96 6 -88Z" />
        <path d="M6 -88 Q-12 -128 -34 -122 Q-8 -114 6 -88Z" />
        <path d="M6 -88 Q-24 -88 -36 -58 Q-16 -78 6 -88Z" />
      </g>
      <g fill="#1f5c46">
        <path d="M6 -88 Q34 -112 58 -84 Q32 -96 6 -88Z" />
        <path d="M6 -88 Q24 -128 46 -122 Q20 -114 6 -88Z" />
        <path d="M6 -88 Q36 -88 48 -58 Q28 -78 6 -88Z" />
      </g>
    </g>
  )
}

function Villa({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 6 H176 L196 14 H-6Z" fill="var(--navy-900)" opacity=".25" />
      <path d="M150 -52 L172 -44 V8 H150Z" fill="#b9b3a6" />
      <rect x="0" y="-52" width="150" height="60" fill="var(--ivory)" />
      <path d="M128 -106 L150 -98 V-52 H128Z" fill="#c7c1b3" />
      <rect x="36" y="-106" width="92" height="54" fill="#fff" />
      <rect x="30" y="-111" width="104" height="7" fill="var(--navy-800)" />
      <rect x="-6" y="-56" width="162" height="6" fill="var(--navy-800)" />
      <rect x="50" y="-92" width="40" height="30" fill="var(--navy-600)" />
      <path d="M50 -62 L72 -92 H84 L62 -62Z" fill="#fff" opacity=".18" />
      <rect x="100" y="-92" width="16" height="36" fill="var(--gold-300)" />
      <rect x="12" y="-38" width="56" height="46" fill="var(--navy-600)" />
      <path d="M40 -38 V8" stroke="var(--ivory)" strokeWidth="3" />
      <rect x="82" y="-34" width="22" height="42" fill="#8a5a2b" />
      <rect x="116" y="-36" width="24" height="20" fill="var(--gold-300)" />
      <path d="M52 -112 L60 -124 H102 L94 -112Z" fill="#274b8f" />
      <path d="M66 -112 L74 -124 M80 -112 L88 -124" stroke="#9db4dd" strokeWidth="1.5" />
    </g>
  )
}

function Sky({ id, h, sunX, sunY, r }: { id: string; h: number; sunX: number; sunY: number; r: number }) {
  return (
    <>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--navy-900)" />
          <stop offset=".42" stopColor="var(--navy-600)" />
          <stop offset=".78" stopColor="#d99a6c" />
          <stop offset="1" stopColor="#f6cf86" />
        </linearGradient>
      </defs>
      <rect width="1600" height={h} fill={`url(#sky-${id})`} />
      <circle cx={sunX} cy={sunY} r={r} fill="#fbe3a4" />
    </>
  )
}

function Hero() {
  return (
    <svg className="art" viewBox="0 0 1600 760" aria-hidden="true" preserveAspectRatio="xMaxYMax slice">
      <Sky id="hero" h={680} sunX={1130} sunY={455} r={86} />
      {/* ville lointaine */}
      <path d="M620 560 V520 H668 V488 H706 V530 H760 V500 H800 V470 H838 V535 H1400 V480 H1440 V510 H1500 V470 H1546 V520 H1600 V600 H620Z" fill="#8a6f86" opacity=".55" />
      <path className="arc" pathLength="1" d="M812 520 A330 330 0 0 1 1450 470" stroke="var(--gold-300)" strokeWidth="9" fill="none" strokeLinecap="round" />
      <Tower x={870} y={580} w={78} h={190} i={0} />
      <Tower x={1330} y={580} w={92} h={210} i={4} />
      <Tower x={966} y={584} w={100} h={300} i={1} />
      <Tower x={1210} y={584} w={98} h={270} i={3} />
      <Tower x={1082} y={588} w={112} h={400} i={2} />
      {/* sol, parcelles et voirie */}
      <path d="M0 640 Q420 560 900 574 T1600 566 V760 H0Z" fill="#3d7a58" />
      <path d="M0 668 Q520 596 1000 606 T1600 598 V760 H0Z" fill="#2f6549" />
      <g stroke="var(--gold-300)" strokeOpacity=".5" strokeWidth="2" fill="none">
        <path d="M0 700 Q520 640 1600 640" />
        {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${330 + i * 92} 612 L${120 + i * 124} 760`} />)}
      </g>
      <path d="M300 760 Q760 640 1600 676 V716 Q820 690 520 760Z" fill="#33405c" />
      <path d="M410 760 Q800 664 1600 696" stroke="var(--gold-300)" strokeWidth="3" strokeDasharray="26 20" fill="none" />
      <Villa x={760} y={634} s={0.8} />
      <Villa x={1400} y={644} s={0.95} />
      <Palm x={730} y={646} s={0.95} />
      <Palm x={930} y={640} s={0.7} />
      <Palm x={1376} y={650} s={1.05} />
      <Palm x={1588} y={654} s={0.9} />
    </svg>
  )
}

function Lake() {
  return (
    <>
      <Sky id="lake" h={330} sunX={600} sunY={250} r={44} />
      <path d="M0 312 Q160 268 330 296 T800 280 V350 H0Z" fill="#c79a78" />
      <path d="M0 318 H800 V520 H0Z" fill="#e58aa6" />
      <path d="M0 318 H800 V346 Q400 366 0 342Z" fill="#f3b4c4" />
      <g stroke="#fbe0e6" strokeWidth="3" strokeLinecap="round">
        <path d="M540 340 H662 M560 354 H640 M575 368 H622 M110 366 H190 M250 386 H300 M700 400 H760" />
      </g>
      {/* pirogue */}
      <path d="M566 408 Q640 432 724 402 Q706 432 646 434 Q590 434 566 408Z" fill="var(--navy-800)" />
      <path d="M574 412 Q640 434 716 408" stroke="var(--gold-300)" strokeWidth="4" fill="none" />
      <path d="M0 400 Q210 376 400 424 T640 520 H0Z" fill="#e9cf9f" />
      <path d="M0 422 Q200 398 370 442 T560 520 H0Z" fill="#3d7a58" />
      <Tower x={24} y={410} w={64} h={170} i={0} />
      <Tower x={118} y={414} w={70} h={230} i={1} />
      <Villa x={226} y={446} s={0.86} />
      <Villa x={60} y={500} s={0.95} />
      <Palm x={214} y={470} s={0.95} />
      <Palm x={402} y={470} s={0.8} />
      <Palm x={282} y={512} s={0.75} />
    </>
  )
}

function Crane({ x, y, s = 1, c = 'var(--navy-800)' }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeWidth="7" fill="none" strokeLinejoin="round">
      <path d="M0 0 L10 -130 M64 0 L54 -130 M5 -60 H59 M-40 -130 H190 M32 -190 L190 -130 M32 -190 L-40 -130 M32 -190 V-130" />
      <path d="M140 -130 V-84" strokeWidth="3" />
      <rect x="122" y="-84" width="36" height="18" fill="var(--gold-500)" stroke="none" />
    </g>
  )
}

function Port() {
  const box = ['var(--gold-500)', 'var(--navy-600)', 'var(--ivory)', '#b4533c']
  return (
    <>
      <Sky id="port" h={320} sunX={220} sunY={236} r={42} />
      <path d="M0 296 H800 V400 H0Z" fill="#2c5d8f" />
      <g stroke="#7fa6cb" strokeWidth="3" strokeLinecap="round"><path d="M150 312 H290 M180 326 H262 M40 342 H110 M340 350 H420" /></g>
      {/* navire */}
      <path d="M96 300 H430 L404 344 H128Z" fill="var(--navy-900)" />
      <path d="M118 334 H410 L404 344 H128Z" fill="#b4533c" />
      <rect x="116" y="242" width="38" height="58" fill="var(--ivory)" />
      <rect x="122" y="250" width="26" height="8" fill="var(--navy-600)" />
      {Array.from({ length: 21 }, (_, i) => {
        const c = i % 7, r = Math.floor(i / 7)
        return r === 2 && (c === 0 || c === 6) ? null : <rect key={i} x={164 + c * 35} y={280 - r * 20} width="33" height="18" fill={box[(i * 3 + r) % 4]} />
      })}
      <path d="M440 330 H800 V400 H400Z" fill="#a9a597" />
      <Crane x={470} y={334} />
      <Crane x={640} y={334} s={0.86} c="var(--navy-600)" />
      {/* le site et ses parcelles */}
      <path d="M0 392 Q400 350 800 380 V520 H0Z" fill="#c9a36c" />
      <path d="M0 420 Q400 378 800 404 V520 H0Z" fill="#3d7a58" />
      <g stroke="var(--gold-300)" strokeWidth="2" strokeOpacity=".75" fill="none">
        <path d="M0 460 Q400 420 800 442" />
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${60 + i * 72} 404 L${-40 + i * 92} 520`} />)}
      </g>
      <Villa x={70} y={478} s={0.8} />
      <Villa x={300} y={466} s={0.74} />
      <Villa x={540} y={478} s={0.84} />
      <Palm x={250} y={486} s={0.8} />
      <Palm x={490} y={486} s={0.76} />
      <Palm x={738} y={488} s={0.85} />
    </>
  )
}

function Plain() {
  return (
    <>
      <Sky id="plain" h={330} sunX={410} sunY={262} r={46} />
      <path d="M0 300 Q200 268 420 292 T800 276 V360 H0Z" fill="#a87f63" />
      <path d="M0 330 Q360 296 800 322 V520 H0Z" fill="#d8b478" />
      <path d="M0 372 Q360 330 800 356 V520 H0Z" fill="#6d9160" />
      <path d="M0 440 Q400 380 800 416 V520 H0Z" fill="#3d7a58" />
      {/* route */}
      <path d="M392 318 H408 Q430 400 620 520 H400 Q380 400 392 318Z" fill="#33405c" />
      <path d="M401 324 Q414 408 508 520" stroke="var(--gold-300)" strokeWidth="4" strokeDasharray="14 12" fill="none" />
      {/* bornes et limites du terrain */}
      <path d="M60 470 L160 372 H362 L356 486Z" fill="var(--gold-300)" fillOpacity=".18" stroke="var(--gold-300)" strokeWidth="3" strokeDasharray="10 8" />
      {[[60, 470], [160, 372], [362, 372], [356, 486]].map(([x, y]) => (
        <g key={`${x}`}><path d={`M${x} ${y} v-34`} stroke="var(--ivory)" strokeWidth="4" /><path d={`M${x} ${y - 34} l20 7 l-20 7Z`} fill="var(--gold-500)" /></g>
      ))}
      {/* baobab */}
      <g transform="translate(640 404)">
        <path d="M-60 6 H76 L96 14 H-40Z" fill="var(--navy-900)" opacity=".2" />
        <path d="M-26 8 Q-16 -50 -30 -100 L-60 -140 L-52 -146 L-20 -116 L-14 -160 L-4 -160 L2 -118 L34 -156 L42 -150 L18 -104 Q10 -50 26 8Z" fill="#8c6a4f" />
        <path d="M6 -118 L34 -156 L42 -150 L18 -104 Q10 -50 26 8 H6 Q0 -60 6 -118Z" fill="#6c4e39" />
        <g fill="#3d7a58"><ellipse cx="-58" cy="-150" rx="36" ry="17" /><ellipse cx="-10" cy="-172" rx="42" ry="19" /><ellipse cx="42" cy="-162" rx="40" ry="17" /></g>
        <g fill="#5b9a72"><ellipse cx="-64" cy="-155" rx="24" ry="9" /><ellipse cx="-18" cy="-178" rx="28" ry="10" /><ellipse cx="34" cy="-168" rx="25" ry="8" /></g>
      </g>
      <Palm x={724} y={448} s={0.8} />
    </>
  )
}

export default function Art({ kind }: { kind: Kind }) {
  if (kind === 'hero') return <Hero />
  return (
    <svg className="art" viewBox="0 0 800 520" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {kind === 'lake' ? <Lake /> : kind === 'port' ? <Port /> : <Plain />}
    </svg>
  )
}
