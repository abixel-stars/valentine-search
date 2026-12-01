import { IconHeart } from './Icons'

// Ledakan hati kecil sebagai respons atas aksi. n hati memancar sekali lalu diam.
export default function Burst({ n = 10, radius = 90 }) {
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="burst-heart" style={{ '--a': `${(360 / n) * i}deg`, '--r': `${radius - (i % 3) * 14}px`, '--n': i % 3 }}>
          <IconHeart size={14} />
        </span>
      ))}
    </span>
  )
}
