import { AWA, AWA_META } from '../assets'
import { PHOTOS } from '../content'

// Foto Awa dengan titik fokus wajah. shape: rect | heart | arch | circle | polaroid.
// Bingkai putih tipis pada hati/lengkung/lingkaran dibuat dengan padding pada
// pembungkus, lalu gambar di dalamnya dipangkas dengan bentuk yang sama.
// alt={null} menandai foto sebagai dekorasi (foto yang sama tampil berulang).
export default function Photo({ id, shape = 'rect', className = '', style, alt, eager = false }) {
  const p = PHOTOS[id]
  const meta = AWA_META[id]
  const text = alt === undefined ? p.alt : alt
  return (
    <span className={`photo photo--${shape} ${className}`.trim()} style={style}>
      <span className="photo-inner">
        <img
          className="photo-img"
          src={AWA[id]}
          alt={text || ''}
          aria-hidden={text ? undefined : 'true'}
          width={meta.w}
          height={meta.h}
          style={{ objectPosition: `${p.fx * 100}% ${p.fy * 100}%` }}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
        />
      </span>
    </span>
  )
}
