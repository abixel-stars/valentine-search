import { Ch01, P01, P02 } from './spread01'
import { Ch02, P03, P04 } from './spread02'
import { Ch03, P05, P06 } from './spread03'
import { Ch04, P07, P08 } from './spread04'
import { Ch05, P09, P10 } from './spread05'
import { Ch06, P11, P12 } from './spread06'
import { Ch07, P13, P14 } from './spread07'
import { Ch08, P15, P16 } from './spread08'
import { Ch09, P17, P18 } from './spread09'
import { Ch10, P19, P20 } from './spread10'
import { Ch11, P21, P22 } from './spread11'

// 22 momen yang disajikan dalam 11 bagian web responsif native.
const defs = [
  ['cream', 'Sampul', P01], ['cream', 'I love you', P02],
  ['cream', 'Pages of us', P03], ['cream', 'Kalender', P04],
  ['cherry', 'Chapter', P05], ['cream', 'Awal cerita', P06],
  ['cream', 'Abi', P07], ['cream', 'Awa', P08],
  ['cream', 'Kolase foto', P09], ['cherry', 'Surat anniversary', P10],
  ['cream', 'Kamu dan aku', P11], ['cherry', 'Little frames', P12],
  ['cream', 'I love…', P13], ['cream', 'Bagian terbaik', P14],
  ['dark', 'Tiga foto', P15], ['cherry', 'Cinta dalam hidupku', P16],
  ['cream', 'Lagu-lagu kita', P17], ['cream', 'Tentang lagu', P18],
  ['cherry', 'Kamu akan', P19], ['cherry', 'Jadi yang terakhir', P20],
  ['cream', 'Giliranmu', P21], ['cherry', 'Happy Anniversary', P22],
]

export const PAGES = defs.map(([tone, label, Comp], i) => ({
  n: i + 1,
  tone,
  label,
  Comp,
}))

export const CHAPTERS = [Ch01, Ch02, Ch03, Ch04, Ch05, Ch06, Ch07, Ch08, Ch09, Ch10, Ch11]
