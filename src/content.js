// =====================================================================
// content.js: SATU-SATUNYA tempat teks, foto, dan fakta di buku ini.
// Edit di sini tanpa menyentuh komponen. Yang tidak diisi tidak ditampilkan
// sebagai kolom kosong (lihat catatan "OPSIONAL").
//
// Fakta yang pasti (dari Abi): nama Abi dan Awa, anniversary 28-04-2025.
// Teks lain di bawah adalah NASKAH BAWAAN dari asisten: sapaan umum yang tidak
// mengklaim peristiwa tertentu. Ganti dengan kata-kata Abi sendiri.
// =====================================================================

export const COUPLE = {
  from: 'Abi',
  to: 'Awa',
  anniversary: { y: 2025, m: 4, d: 28 },
  valentine: { m: 2, d: 14 },
}

// Foto Awa: titik fokus wajah (fx, fy dalam 0..1) dipakai object-position agar
// wajah tidak terpotong saat dipangkas ke bentuk hati, lingkaran, dan polaroid.
export const PHOTOS = {
  'awa-01': { fx: 0.26, fy: 0.4, alt: 'Awa berhijab hitam, menopang dagu dengan tangan, tersenyum tipis' },
  'awa-02': { fx: 0.8, fy: 0.44, alt: 'Awa berhijab pink membentuk tanda peace di bawah pepohonan' },
  'awa-03': { fx: 0.78, fy: 0.47, alt: 'Awa berhijab hitam dan berjaket abu-abu di acara luar ruangan' },
  'awa-04': { fx: 0.82, fy: 0.36, alt: 'Awa berhijab biru keabu-abuan menatap ke atas' },
  'awa-05': { fx: 0.72, fy: 0.3, alt: 'Awa berhijab gelap dengan latar ungu, tangan menopang pipi' },
  'awa-06': { fx: 0.78, fy: 0.45, alt: 'Awa berhijab pink muda menopang dagu dengan kedua tangan' },
  'awa-07': { fx: 0.76, fy: 0.42, alt: 'Awa berhijab putih dengan stiker hati pink' },
  'awa-08': { fx: 0.47, fy: 0.28, alt: 'Awa berkacamata hitam dan berhijab hitam dengan latar hijau' },
  'awa-09': { fx: 0.3, fy: 0.62, alt: 'Awa berkacamata hitam berfoto di cermin bundar' },
  'awa-10': { fx: 0.52, fy: 0.82, alt: 'Awa berdiri di lorong kayu dengan mural daun berwarna' },
  'awa-11': { fx: 0.35, fy: 0.5, alt: 'Awa berfoto di depan cermin kafe sambil memegang kamera' },
  'awa-12': { fx: 0.65, fy: 0.38, alt: 'Awa berhijab cokelat tua memiringkan kepala' },
  'awa-13': { fx: 0.35, fy: 0.55, alt: 'Awa berhoodie motif macan tutul dalam cahaya biru' },
}

export const COPY = {
  title: 'Pages of us',
  cover: { kicker: 'The day of', title: 'Anniversary' },
  loveYou: { script: 'I love you.', signature: 'dari Abi, untuk Awa' },
  pagesOfUs: { title: ['Pages', 'of us'], line: 'Untuk Awa, dari Abi.' },
  chapter: { kicker: "it's our", word: 'Chapter' },
  met: {
    words: ['How', 'we', 'met', 'for', 'the', '1st', 'time'],
    caption: 'Bagian ini milik cerita kita berdua.',
  },
  profileAbi: { tag: 'Penulis halaman ini.' },
  profileAwa: { tag: 'Pemilik semua halaman ini.' },
  // OPSIONAL: isi untuk menampilkan baris profil di kartu masing-masing.
  profileFields: { abi: [], awa: [] },
  letter: {
    heading: 'Happy Anniversary!',
    lead: ['Satu tahun lagi,', 'satu bab lagi,', 'satu alasan lagi untuk merayakanmu.'],
    underline: ['tahun', 'bab', 'alasan'],
    body: 'Semoga perjalanan ini terus dipenuhi tawa, hal-hal kecil yang berarti, dan kebahagiaan yang tidak ada habisnya. Terima kasih sudah ada, untuk semua yang sudah kita lalui dan semua yang masih akan datang.',
    signoff: 'Abi',
  },
  youAndMe: {
    top: 'Kamu dan aku',
    story: 'berawal dari cerita yang sangat sederhana',
    now: 'dan sekarang',
    end: '"kita" jadi hal favoritku.',
  },
  frames: { title: 'Little frames', note: 'Tiga bingkai kecil, semuanya kamu.' },
  iLove: {
    title: 'I love…',
    items: [
      'senyummu',
      'caramu tertawa',
      'sabarmu',
      'caramu peduli',
      'dirimu apa adanya',
      'tatapanmu',
      'suaramu',
      'kehadiranmu',
      'kebaikanmu',
      'caramu menjadi kamu',
    ],
  },
  bestPart: { words: ["You're", 'the', 'best', 'part'] },
  loveOfLife: { words: ["You're", 'the love', 'of', 'my life.'] },
  songs: {
    title: 'Our favorite songs',
    // OPSIONAL: isi { title:'Judul', artist:'Penyanyi', src:'/audio/berkas.mp3' }.
    // Tanpa src, piringan hanya berputar tanpa suara. Taruh berkas audio di public/audio/.
    list: [],
    slots: 5,
    paragraph:
      'Setiap lagu menyimpan potongan hari. Setiap kali kita mendengarkannya, ada tawa, ada obrolan kecil, dan ada kenangan yang terasa sedikit lebih istimewa. Semoga lagu-lagu ini terus menemani kita ke bab-bab berikutnya.',
  },
  last: { left: ['Kamu', 'akan'], right: ['jadi', 'yang', 'terakhir'] },
  reply: {
    title: 'Giliranmu',
    lead: 'Tulis satu harapan untuk Abi. Pesannya terkirim sendiri, tanpa pindah halaman.',
    placeholder: 'Tulis harapanmu di sini…',
    send: 'Kirim harapan',
    sent: 'Harapanmu sudah terkirim.',
  },
  closing: { script: 'Happy Anniversary', to: 'Awa', text: 'Terima kasih sudah menjadi bab favoritku.', again: 'Baca dari awal' },
}

// Daftar halaman untuk "Daftar isi" (satu entri per spread, 11 spread = 22 halaman).
export const SPREAD_TITLES = [
  'Sampul',
  'Pages of us',
  'Chapter & awal cerita',
  'Abi & Awa',
  'Surat anniversary',
  'Kamu dan aku',
  'I love…',
  'Bagian terbaik',
  'Lagu-lagu kita',
  'Yang terakhir',
  'Giliranmu',
]
