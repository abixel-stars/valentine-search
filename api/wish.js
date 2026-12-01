// api/wish.js
// Endpoint Harapan: POST /api/wish -> Telegram Bot API (sendMessage).
// Token dan chat id HANYA dari env var Vercel. Jangan hardcode, jangan log.

const TELEGRAM_API_URL = "https://api.telegram.org";
const MAX_MESSAGE_CHARS = 1000;
const MAX_BODY_BYTES = 4096;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 5;
const TELEGRAM_TIMEOUT_MS = 8000;
const MAX_STORED_IPS = 1000;

// Rate limit in-memory. Best-effort di serverless Vercel: tiap cold start
// atau instans baru mulai dari nol, jadi angka 5 per menit bukan jaminan
// keras. Lihat catatan rate limit di bagian 1 dokumen ini untuk konsekuensinya.
const hitsByIp = new Map();

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  for (const [key, entry] of hitsByIp) {
    if (entry.resetAt <= now) hitsByIp.delete(key);
  }
  if (hitsByIp.size >= MAX_STORED_IPS) {
    hitsByIp.delete(hitsByIp.keys().next().value);
  }
  const entry = hitsByIp.get(ip);
  if (!entry) {
    hitsByIp.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count += 1;
  return false;
}

function parseBody(req) {
  const raw = req.body;
  if (raw === undefined || raw === null) return {};
  if (Buffer.isBuffer(raw)) {
    const text = raw.toString("utf8");
    if (text.length > MAX_BODY_BYTES) {
      const err = new Error("body too large");
      err.code = "BODY_TOO_LARGE";
      throw err;
    }
    if (!text.trim()) return {};
    return JSON.parse(text);
  }
  if (typeof raw === "object") return raw;
  if (typeof raw === "string") {
    if (raw.length > MAX_BODY_BYTES) {
      const err = new Error("body too large");
      err.code = "BODY_TOO_LARGE";
      throw err;
    }
    if (!raw.trim()) return {};
    return JSON.parse(raw);
  }
  return {};
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Metode tidak diizinkan." });
  }

  // Pertahanan tambahan: tolak request browser lintas origin.
  // Request tanpa header Origin (mis. curl) tetap diproses.
  const origin = req.headers.origin;
  if (origin && req.headers.host) {
    try {
      if (new URL(origin).host !== req.headers.host) {
        return res.status(403).json({ ok: false, error: "Tidak diizinkan." });
      }
    } catch {
      return res.status(403).json({ ok: false, error: "Tidak diizinkan." });
    }
  }

  if (isRateLimited(getClientIp(req))) {
    res.setHeader("Retry-After", "60");
    return res
      .status(429)
      .json({ ok: false, error: "Terlalu banyak percobaan. Coba lagi nanti." });
  }

  let body;
  try {
    body = parseBody(req);
  } catch (err) {
    if (err && err.code === "BODY_TOO_LARGE") {
      return res.status(413).json({ ok: false, error: "Pesan tidak valid." });
    }
    return res.status(422).json({ ok: false, error: "Pesan tidak valid." });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(422).json({ ok: false, error: "Pesan tidak valid." });
  }

  const message =
    typeof body.message === "string" ? body.message.trim() : null;
  if (!message || message.length > MAX_MESSAGE_CHARS) {
    return res.status(422).json({ ok: false, error: "Pesan tidak valid." });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("wish: konfigurasi tidak lengkap");
    return res.status(500).json({ ok: false, error: "Gagal mengirim pesan." });
  }

  const text = `valentine_wish:awa\n${message}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TELEGRAM_TIMEOUT_MS);
  try {
    const tgRes = await fetch(`${TELEGRAM_API_URL}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
    });

    let tgData = null;
    try {
      tgData = await tgRes.json();
    } catch {
      tgData = null;
    }

    if (!tgRes.ok || !tgData || tgData.ok !== true) {
      console.error("wish: telegram gagal", tgRes.status);
      return res.status(502).json({ ok: false, error: "Gagal mengirim pesan." });
    }
    return res.status(200).json({ ok: true });
  } catch {
    console.error("wish: telegram gagal");
    return res.status(502).json({ ok: false, error: "Gagal mengirim pesan." });
  } finally {
    clearTimeout(timer);
  }
}
