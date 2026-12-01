"""Pipeline aset Valentine Book.

Jalankan dari root proyek:
    python3 tools/make_assets.py [folder_bahan] [folder_foto_awa]

1. Elemen (cutout): latar dihapus dengan flood-fill dari tepi gambar, sehingga area putih
   di DALAM objek (kertas pembungkus, highlight) tetap utuh. Tepi di-feather dan
   di-un-premultiply agar tanpa halo. Jendela tertutup (photostrip, layar kamera, polaroid)
   dibolongi supaya foto Awa bisa diletakkan di belakangnya; koordinat jendela ditulis ke
   src/assets/cutouts/meta.json (persen terhadap gambar).
2. Foto Awa: dipilih dan dipangkas (kolase 2x2 diambil satu petak), diperkecil, WebP tanpa
   metadata. Foto asli Awa TIDAK dimasukkan ke repo (pribadi); hanya hasil WebP.
3. Font: subset Latin, WOFF (TeX Gyre Chorus untuk huruf tulisan tangan, Poppins untuk teks).
"""
import sys, os, glob, json
import numpy as np, cv2
from scipy import ndimage as ndi
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BAHAN = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'assets/source/bahan')
AWA = sys.argv[2] if len(sys.argv) > 2 else None
OUT = os.path.join(ROOT, 'src/assets')
for d in ('cutouts', 'awa', 'fonts'):
    os.makedirs(f'{OUT}/{d}', exist_ok=True)

files = sorted(glob.glob(os.path.join(BAHAN, '*')))


def src(i):
    return files[i]


def border_color(a):
    b = np.concatenate([a[:3].reshape(-1, 3), a[-3:].reshape(-1, 3), a[:, :3].reshape(-1, 3), a[:, -3:].reshape(-1, 3)])
    return np.median(b, axis=0)


def finish(rgb, alpha, name, maxdim=900):
    ys, xs = np.where(alpha > 0.02)
    pad = 6
    h, w = alpha.shape
    y0, y1 = max(0, ys.min() - pad), min(h, ys.max() + pad + 1)
    x0, x1 = max(0, xs.min() - pad), min(w, xs.max() + pad + 1)
    out = np.dstack([rgb, alpha * 255]).astype(np.uint8)[y0:y1, x0:x1]
    im = Image.fromarray(out, 'RGBA')
    if max(im.size) > maxdim:
        s = maxdim / max(im.size)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    im.save(f'{OUT}/cutouts/{name}.webp', quality=92, alpha_quality=100, method=6)
    return im


def windows_of(im):
    a = np.array(im)[..., 3]
    lab, k = ndi.label(a < 8)
    res = []
    for j in range(1, k + 1):
        m = lab == j
        if m.sum() > 2500 and not (m[0].any() or m[-1].any() or m[:, 0].any() or m[:, -1].any()):
            ys, xs = np.where(m)
            res.append([
                round(xs.min() / im.width * 100, 2), round(ys.min() / im.height * 100, 2),
                round((xs.max() - xs.min() + 1) / im.width * 100, 2), round((ys.max() - ys.min() + 1) / im.height * 100, 2),
            ])
    return sorted(res, key=lambda r: (r[1], r[0]))


def cutout(i, name, mode='color', tol=9, holes=None, keep_small=False, maxdim=900):
    im = ImageOps.exif_transpose(Image.open(src(i)))
    arr = np.array(im.convert('RGB')).astype(np.int16)
    h, w = arr.shape[:2]
    if mode == 'color':
        bg = border_color(arr)
        cand = np.abs(arr - bg).max(axis=2) <= tol
    else:  # lowsat: putih/abu muda berpola kotak-kotak
        hsv = cv2.cvtColor(arr.astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32)
        cand = (hsv[..., 1] <= 38) & (hsv[..., 2] >= 205)
        bg = np.array([255, 255, 255.0])
    lab, n = ndi.label(cand)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bgmask = np.isin(lab, list(edge))
    fg = ~bgmask
    if holes:
        lo, hi = holes
        white = (np.abs(arr - border_color(arr)).max(axis=2) <= 7) if mode == 'color' else cand
        wl, wk = ndi.label(white)
        for j in range(1, wk + 1):
            m = wl == j
            a = int(m.sum())
            if lo <= a <= hi and not (m[0].any() or m[-1].any() or m[:, 0].any() or m[:, -1].any()):
                fg &= ~m
    if not keep_small:
        fg = ndi.binary_opening(fg, iterations=1)
        l2, n2 = ndi.label(fg)
        if n2 > 1:
            sizes = ndi.sum(fg, l2, range(1, n2 + 1))
            keep = [k + 1 for k, s in enumerate(sizes) if s >= max(60, 0.0006 * h * w)]
            fg = np.isin(l2, keep)
    fge = ndi.binary_erosion(fg, iterations=1)
    alpha = np.clip((cv2.GaussianBlur(fge.astype(np.float32), (0, 0), 0.9) - 0.08) / 0.84, 0, 1)
    a = np.maximum(alpha, 1e-3)[..., None]
    rgb = np.clip((arr - (1 - a) * bg) / a, 0, 255)
    rgb = np.where(alpha[..., None] > 0.98, arr, rgb)
    return finish(rgb, alpha, name, maxdim)


def copy_rgba(i, name, maxdim=900):
    im = Image.open(src(i)).convert('RGBA')
    arr = np.array(im)
    return finish(arr[..., :3], arr[..., 3] / 255.0, name, maxdim)


def cloud(i, name):
    arr = np.array(Image.open(src(i)).convert('RGB')).astype(np.float32)
    alpha = np.clip(arr.max(axis=2) / 255.0, 0, 1)
    rgb = np.clip(arr / np.maximum(alpha, 1e-3)[..., None], 0, 255)
    return finish(rgb, alpha, name, 800)


meta = {}
if BAHAN and os.path.isdir(BAHAN):
    jobs = [
        ('heart', lambda: cutout(0, 'heart', tol=16)),
        ('strip-camera', lambda: cutout(1, 'strip-camera', tol=12, maxdim=800)),
        ('polaroid-clips', lambda: copy_rgba(2, 'polaroid-clips')),
        ('cloud', lambda: cloud(5, 'cloud')),
        ('canon', lambda: cutout(6, 'canon', holes=(30000, 120000))),
        ('birds-a', lambda: cutout(7, 'birds-a', mode='lowsat', keep_small=True)),
        ('leica', lambda: cutout(9, 'leica', tol=10)),
        ('love', lambda: cutout(10, 'love', tol=8)),
        ('vinyl', lambda: cutout(11, 'vinyl', tol=10)),
        ('fuji', lambda: copy_rgba(12, 'fuji')),
        ('tulips-cut', lambda: copy_rgba(13, 'tulips-cut')),
        ('roses', lambda: cutout(15, 'roses', tol=10, holes=(300, 1500))),
        ('clip', lambda: cutout(17, 'clip', tol=8)),
        ('burst', lambda: cutout(18, 'burst', tol=8)),
        ('bouquet-news', lambda: cutout(19, 'bouquet-news', tol=8)),
        ('strip-red', lambda: cutout(20, 'strip-red', tol=7, holes=(20000, 80000))),
        ('birds-b', lambda: cutout(21, 'birds-b', mode='lowsat', keep_small=True)),
        ('dove', lambda: cutout(23, 'dove', tol=12)),
        ('tulips-painted', lambda: cutout(24, 'tulips-painted', tol=8)),
        ('bow', lambda: cutout(25, 'bow', tol=7)),
        ('man-question', lambda: cutout(27, 'man-question', tol=17, holes=(3000, 40000))),
    ]
    for name, fn in jobs:
        im = fn()
        meta[name] = {'w': im.width, 'h': im.height}
        win = windows_of(im)
        if win:
            meta[name]['windows'] = win
        print(f'{name:16s} {im.width}x{im.height}  {os.path.getsize(f"{OUT}/cutouts/{name}.webp") // 1024}KB  windows={win}')
    json.dump(meta, open(f'{OUT}/cutouts/meta.json', 'w'), indent=1)

# ---- strip-red: hapus tanggal cetak bawaan stok ("08/06/2026") di bawah barcode.
#      Diganti teks HTML dengan tanggal anniversary (lihat spread06.jsx).
if os.path.exists(f'{OUT}/cutouts/strip-red.webp'):
    sim = Image.open(f'{OUT}/cutouts/strip-red.webp').convert('RGBA')
    sa = np.array(sim)
    sh, sw = sa.shape[:2]
    sa[int(sh * 0.943):int(sh * 0.964), int(sw * 0.25):int(sw * 0.75), :3] = (68, 1, 3)
    Image.fromarray(sa, 'RGBA').save(f'{OUT}/cutouts/strip-red.webp', quality=92, alpha_quality=100, method=6)
    print('strip-red: tanggal cetak stok dihapus')

# ---- Foto Awa: (indeks di folder terurut, nama, crop opsional)
PHOTOS = [
    (0, 'awa-01', None), (3, 'awa-02', None), (5, 'awa-03', None), (7, 'awa-04', None),
    (11, 'awa-05', None), (15, 'awa-06', None), (16, 'awa-07', None), (2, 'awa-08', None),
    (12, 'awa-09', None), (13, 'awa-10', None), (8, 'awa-11', None),
    (1, 'awa-12', (0, 0, 0.5, 0.5)),  # kolase 2x2: petak kiri-atas
    (4, 'awa-13', None),
]
pm = {}
if AWA and os.path.isdir(AWA):
    af = sorted(glob.glob(os.path.join(AWA, '*')))
    for i, name, crop in PHOTOS:
        im = Image.open(af[i])
        im = ImageOps.exif_transpose(im).convert('RGB')
        if crop:
            W, H = im.size
            im = im.crop((int(crop[0] * W), int(crop[1] * H), int(crop[2] * W), int(crop[3] * H)))
        if max(im.size) > 1100:
            s = 1100 / max(im.size)
            im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        im.save(f'{OUT}/awa/{name}.webp', quality=82, method=6)  # tanpa metadata EXIF
        pm[name] = {'w': im.width, 'h': im.height}
        print(f'{name} {im.width}x{im.height} {os.path.getsize(f"{OUT}/awa/{name}.webp") // 1024}KB')
    json.dump(pm, open(f'{OUT}/awa/meta.json', 'w'), indent=1)

# ---- Font (subset Latin -> WOFF)
from fontTools import subset
from fontTools.ttLib import TTFont

FONTS = [
    ('/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyrechorus-mediumitalic.otf', 'chorus'),
    ('/usr/share/fonts/truetype/google-fonts/Poppins-Light.ttf', 'poppins-300'),
    ('/usr/share/fonts/truetype/google-fonts/Poppins-Regular.ttf', 'poppins-400'),
    ('/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf', 'poppins-500'),
]
for path, name in FONTS:
    if not os.path.exists(path):
        print('font tidak ada:', path)
        continue
    opts = subset.Options()
    opts.flavor = 'woff'
    opts.layout_features = ['*']
    opts.name_IDs = ['*']
    opts.notdef_outline = True
    f = TTFont(path)
    s = subset.Subsetter(opts)
    s.populate(unicodes=list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2192])
    s.subset(f)
    f.flavor = 'woff'
    f.save(f'{OUT}/fonts/{name}.woff')
    print('font', name, os.path.getsize(f'{OUT}/fonts/{name}.woff') // 1024, 'KB')
