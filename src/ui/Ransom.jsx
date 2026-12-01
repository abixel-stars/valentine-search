import { LETTERS } from '../assets'

// Kata dari huruf potongan (gaya surat tebusan). Hanya huruf a, b, i, w yang ada,
// cukup untuk nama "abi" dan "awa".
export default function Ransom({ word, className = '' }) {
  const chars = String(word).toLowerCase().split('')
  if (chars.some((c) => !LETTERS[c])) return null
  return (
    <span className={`ransom ${className}`.trim()} role="img" aria-label={word}>
      {chars.map((c, i) => (
        <img key={`${c}-${i}`} className="ransom-letter" style={{ '--i': i }} src={LETTERS[c]} alt="" aria-hidden="true" width="120" height="140" loading="eager" draggable={false} />
      ))}
    </span>
  )
}
