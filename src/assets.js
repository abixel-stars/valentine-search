// Indeks aset. Semua gambar diimpor eksplisit supaya dibundle Vite dan hash-nya stabil.
// Dibuat oleh tools/make_assets.py; urutan di sini mengikuti berkas di src/assets/.

import heartUrl from './assets/cutouts/heart.webp'
import polaroidClipsUrl from './assets/cutouts/polaroid-clips.webp'
import canonUrl from './assets/cutouts/canon.webp'
import birdsAUrl from './assets/cutouts/birds-a.webp'
import leicaUrl from './assets/cutouts/leica.webp'
import loveUrl from './assets/cutouts/love.webp'
import tulipsCutUrl from './assets/cutouts/tulips-cut.webp'
import clipUrl from './assets/cutouts/clip.webp'
import burstUrl from './assets/cutouts/burst.webp'
import stripRedUrl from './assets/cutouts/strip-red.webp'
import doveUrl from './assets/cutouts/dove.webp'
import bowUrl from './assets/cutouts/bow.webp'
import manQuestionUrl from './assets/cutouts/man-question.webp'
import awa01Url from './assets/awa/awa-01.webp'
import awa02Url from './assets/awa/awa-02.webp'
import awa03Url from './assets/awa/awa-03.webp'
import awa04Url from './assets/awa/awa-04.webp'
import awa05Url from './assets/awa/awa-05.webp'
import awa06Url from './assets/awa/awa-06.webp'
import awa07Url from './assets/awa/awa-07.webp'
import awa08Url from './assets/awa/awa-08.webp'
import awa09Url from './assets/awa/awa-09.webp'
import awa10Url from './assets/awa/awa-10.webp'
import awa11Url from './assets/awa/awa-11.webp'
import awa12Url from './assets/awa/awa-12.webp'
import awa13Url from './assets/awa/awa-13.webp'
import letter_a from './assets/letters/a.webp'
import letter_b from './assets/letters/b.webp'
import letter_i from './assets/letters/i.webp'
import letter_w from './assets/letters/w.webp'
import cutMeta from './assets/cutouts/meta.json'
import awaMeta from './assets/awa/meta.json'

export const CUT = {
  'heart': heartUrl,
  'polaroid-clips': polaroidClipsUrl,
  'canon': canonUrl,
  'birds-a': birdsAUrl,
  'leica': leicaUrl,
  'love': loveUrl,
  'tulips-cut': tulipsCutUrl,
  'clip': clipUrl,
  'burst': burstUrl,
  'strip-red': stripRedUrl,
  'dove': doveUrl,
  'bow': bowUrl,
  'man-question': manQuestionUrl,
}

export const AWA = {
  'awa-01': awa01Url,
  'awa-02': awa02Url,
  'awa-03': awa03Url,
  'awa-04': awa04Url,
  'awa-05': awa05Url,
  'awa-06': awa06Url,
  'awa-07': awa07Url,
  'awa-08': awa08Url,
  'awa-09': awa09Url,
  'awa-10': awa10Url,
  'awa-11': awa11Url,
  'awa-12': awa12Url,
  'awa-13': awa13Url,
}

export const LETTERS = { a: letter_a, b: letter_b, i: letter_i, w: letter_w }

export const CUT_META = cutMeta
export const AWA_META = awaMeta

export const ALL_IMAGE_URLS = [...Object.values(CUT), ...Object.values(AWA), ...Object.values(LETTERS)]
