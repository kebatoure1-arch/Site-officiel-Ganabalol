// Plan parcellaire stylisé (décoratif, ne représente aucun site réel).
export default function Parcels() {
  return (
    <svg className="parcels" viewBox="0 0 720 360" aria-hidden="true" preserveAspectRatio="xMaxYMid slice">
      <g className="draw" fill="none" stroke="var(--gold-300)" strokeWidth="2">
        <path pathLength="1" d="M40 380 Q180 190 420 150 T760 20" strokeWidth="12" strokeOpacity=".9" />
        <path pathLength="1" d="M250 400 Q330 260 470 214 T760 130" />
        <path pathLength="1" d="M430 400 Q480 320 580 286 T760 236" />
        <path pathLength="1" d="M-10 230 Q130 110 330 76 T640 -20" />
        {[[150, 128, 330, 400], [236, 98, 420, 330], [330, 76, 520, 330], [420, 52, 610, 290], [510, 24, 690, 260], [600, -6, 760, 210]].map(([a, b, c, d]) => (
          <path key={a} pathLength="1" d={`M${a} ${b} L${c} ${d}`} />
        ))}
      </g>
      <path d="M379 158 L464 137 L513 199 L430 230Z" fill="var(--gold-300)" />
    </svg>
  )
}
