// Le même terrain en trois états : borné, bâti, garanti. Un état par métier.
const iso = (u: number, v: number, z = 0) => `${160 + (u - v) * 140} ${46 + (u + v) * 70 - z}`
const quad = (a: number, b: number, c: number, d: number, z = 0) => `M${iso(a, b, z)} L${iso(c, b, z)} L${iso(c, d, z)} L${iso(a, d, z)}Z`

function Block({ u, v, w = 0.16, h = 30 }: { u: number; v: number; w?: number; h?: number }) {
  const a = u + w, b = v + w
  return (
    <g>
      <path d={`M${iso(u, b)} L${iso(a, b)} L${iso(a, b, h)} L${iso(u, b, h)}Z`} fill="var(--ivory)" />
      <path d={`M${iso(a, v)} L${iso(a, b)} L${iso(a, b, h)} L${iso(a, v, h)}Z`} fill="#8fa3c9" />
      <path d={quad(u, v, a, b, h)} fill="var(--gold-300)" />
    </g>
  )
}

export default function Plot({ step }: { step: number }) {
  const lots = [0.08, 0.3, 0.62, 0.8]
  return (
    <svg className="plot" viewBox="0 0 320 210" aria-hidden="true">
      <path d={`M${iso(0, 1)} L${iso(1, 1)} L${iso(1, 1, -14)} L${iso(0, 1, -14)}Z`} fill="#8d6b3f" />
      <path d={`M${iso(1, 0)} L${iso(1, 1)} L${iso(1, 1, -14)} L${iso(1, 0, -14)}Z`} fill="#6f5230" />
      <path d={quad(0, 0, 1, 1)} fill={step === 0 ? '#d8b478' : '#4d8a66'} />
      {step === 0 && (
        <g>
          <path d={quad(0.12, 0.12, 0.88, 0.88)} fill="#e8cd9a" stroke="var(--navy-800)" strokeWidth="2.5" strokeDasharray="7 6" />
          <path d={`M${iso(0.3, 0.7)} Q160 120 ${iso(0.75, 0.35)} M${iso(0.42, 0.78)} Q180 135 ${iso(0.82, 0.5)}`} stroke="#c09a5e" strokeWidth="2.5" fill="none" />
          {[[0.12, 0.12], [0.88, 0.12], [0.12, 0.88], [0.88, 0.88]].map(([u, v]) => {
            const [x, y] = iso(u, v).split(' ').map(Number)
            return <g key={`${u}${v}`}><path d={`M${x} ${y} v-30`} stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d={`M${x + 1} ${y - 30} l18 6 l-18 7Z`} fill="var(--gold-300)" /></g>
          })}
        </g>
      )}
      {step > 0 && (
        <g>
          <path d={quad(0.49, 0, 0.58, 1)} fill="#33405c" />
          <path d={quad(0, 0.49, 1, 0.58)} fill="#33405c" />
          {lots.map((v, r) => lots.map((u, c) => <Block key={`${r}${c}`} u={u} v={v} w={0.13} h={r === 0 && c < 2 ? 46 : 20} />))}
        </g>
      )}
      {step === 2 && (
        <g>
          <path d="M160 18 L206 34 V74 Q204 112 160 130 Q116 112 114 74 V34Z" fill="var(--gold-300)" />
          <path d="M160 18 L206 34 V74 Q204 112 160 130Z" fill="var(--gold-500)" />
          <path d="M138 74 L154 91 L184 56" stroke="var(--navy-900)" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  )
}
