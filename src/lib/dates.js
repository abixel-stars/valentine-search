// Tanggal faktual untuk grafik gerak dan kalender. Satu-satunya tanggal sumber:
// anniversary 28-04-2025 (Abi). Valentine = 14 Februari. Tidak ada tanggal lain.
import { COUPLE } from '../content'

const START = COUPLE.anniversary

function dayNumber({ y, m, d }) {
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000)
}
export function daysBetween(a, b) {
  return dayNumber(b) - dayNumber(a)
}
export function formatDate({ y, m, d }) {
  return `${String(d).padStart(2, '0')}-${String(m).padStart(2, '0')}-${y}`
}
export function ordinal(n) {
  const r = n % 100
  if (r >= 11 && r <= 13) return `${n}th`
  return `${n}${({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'}`
}

export function relationStats(now = new Date()) {
  const today = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() }
  const total = Math.max(0, daysBetween(START, today))
  let lastYear = today.y
  if (today.m < START.m || (today.m === START.m && today.d < START.d)) lastYear -= 1
  const last = { y: lastYear, m: START.m, d: START.d }
  const next = { y: lastYear + 1, m: START.m, d: START.d }
  const cycle = daysBetween(last, next)
  const sinceLast = daysBetween(last, today)
  let vy = today.y
  if (today.m > COUPLE.valentine.m || (today.m === COUPLE.valentine.m && today.d > COUPLE.valentine.d)) vy += 1
  const toValentine = daysBetween(today, { y: vy, m: COUPLE.valentine.m, d: COUPLE.valentine.d })
  let months = (today.y - START.y) * 12 + (today.m - START.m)
  if (today.d < START.d) months -= 1
  // Chapter ke-N: tahun ke berapa yang sedang dijalani (1 sebelum anniversary pertama).
  const chapter = Math.max(1, lastYear - START.y + 1)
  return {
    today, total, weeks: Math.floor(total / 7), months: Math.max(0, months),
    last, next, cycle, sinceLast, toNext: daysBetween(today, next),
    progress: Math.min(1, Math.max(0, sinceLast / cycle)),
    toValentine, chapter,
  }
}

export const MONTHS_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
export const WEEKDAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

// Matriks kalender: array 6 minggu x 7 hari, null untuk sel kosong.
export function monthMatrix(y, m) {
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay()
  const dim = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const cells = []
  for (let i = 0; i < first; i += 1) cells.push(null)
  for (let d = 1; d <= dim; d += 1) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}
