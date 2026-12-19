// Illustrations vectorielles maison (pas de photos disponibles pour l'instant).
// À remplacer par les rendus 3D et photos drone dès qu'ils existent.

type Kind = 'hero' | 'lake' | 'port' | 'plain'

export default function Art({ kind, label }: { kind: Kind; label: string }) {
  return (
    <svg className="art" viewBox="0 0 640 400" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--navy-900)" />
          <stop offset="1" stopColor="var(--navy-600)" />
        </linearGradient>
        <linearGradient id={`gold-${kind}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--gold-700)" />
          <stop offset=".5" stopColor="var(--gold-300)" />
          <stop offset="1" stopColor="var(--gold-700)" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#sky-${kind})`} />
      {/* parcellaire en filigrane */}
      <g stroke="var(--gold-500)" strokeOpacity=".16" strokeWidth="1" fill="none">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 56 - 40} 400 L${i * 56 + 60} 230`} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${250 + i * 34} L640 ${240 + i * 34}`} />
        ))}
      </g>
      {kind === 'lake' && (
        <g>
          <ellipse cx="420" cy="330" rx="260" ry="46" fill="var(--rose)" opacity=".85" />
          <ellipse cx="420" cy="326" rx="200" ry="28" fill="var(--rose-light)" opacity=".6" />
        </g>
      )}
      {kind === 'port' && (
        <g fill="none" stroke="var(--gold-300)" strokeWidth="5" strokeLinecap="round">
          <path d="M470 300 V150 M470 160 H590 M470 160 L430 200 M560 160 V210" />
          <path d="M520 300 V180 M520 188 H610 M600 188 V230" opacity=".6" />
          <rect x="440" y="300" width="190" height="14" fill="var(--gold-500)" stroke="none" />
        </g>
      )}
      {kind === 'plain' && (
        <g>
          <path d="M0 330 Q320 290 640 320 L640 400 L0 400Z" fill="var(--navy-700)" />
          <path d="M-10 372 L650 300" stroke="var(--gold-300)" strokeWidth="6" />
          <path d="M-10 372 L650 300" stroke="var(--navy-900)" strokeWidth="1.5" strokeDasharray="14 12" />
        </g>
      )}
      {/* silhouettes de bâtiments, rappel du logo */}
      <g fill="#fff">
        <rect x="120" y="200" width="44" height="110" opacity=".9" />
        <rect x="176" y="150" width="62" height="160" />
        <rect x="250" y="100" width="78" height="210" />
        <rect x="340" y="170" width="56" height="140" opacity=".9" />
        <rect x="408" y="215" width="40" height="95" opacity=".8" />
      </g>
      <g fill="var(--navy-800)">
        {[188, 204, 220].map((x) => <rect key={x} x={x} y="166" width="6" height="140" />)}
        {[264, 282, 300].map((x) => <rect key={x} x={x} y="118" width="7" height="188" />)}
        {[352, 368].map((x) => <rect key={x} x={x} y="186" width="6" height="120" />)}
      </g>
      <path d="M60 330 Q320 280 600 320" stroke={`url(#gold-${kind})`} strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M120 140 Q280 -20 470 150" stroke={`url(#gold-${kind})`} strokeWidth="7" fill="none" strokeLinecap="round" />
    </svg>
  )
}
