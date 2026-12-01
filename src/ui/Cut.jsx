import { CUT, CUT_META } from '../assets'

// Elemen gunting (latar sudah dihapus). Dekoratif secara default (alt kosong).
export default function Cut({ name, className = '', style, alt = '' }) {
  const meta = CUT_META[name]
  return (
    <img
      className={`cut cut--${name} ${className}`.trim()}
      style={style}
      src={CUT[name]}
      alt={alt}
      aria-hidden={alt ? undefined : 'true'}
      width={meta.w}
      height={meta.h}
      loading="eager"
      decoding="async"
      draggable={false}
    />
  )
}
