// Bintang bergerigi (starburst) untuk latar potret, seperti di halaman profil referensi.
function points(n, ro, ri) {
  const out = []
  for (let i = 0; i < n * 2; i += 1) {
    const r = i % 2 === 0 ? ro : ri
    const a = (Math.PI * i) / n - Math.PI / 2
    out.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`)
  }
  return out.join(' ')
}

export default function Starburst({ color = '#b3202c', n = 12, inner = 38, className = '', style }) {
  return (
    <svg className={`starburst ${className}`.trim()} style={style} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon points={points(n, 49, inner)} fill={color} />
    </svg>
  )
}
