import crypto from 'node:crypto';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false });
  }

  const secret = process.env.ADMIN_PASSWORD;

  // لو المتغير ما مضبوط في Vercel، ما تفتح لأي زول
  if (!secret) {
    return res.status(500).json({ ok: false, error: 'Server not configured' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const password = (body?.password || '').toString();

  // مقارنة آمنة، ما بتسرب الباسورد
  const a = Buffer.from(password);
  const b = Buffer.from(secret);
  const isOk = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (isOk) {
    return res.json({ ok: true });
  }

  return res.status(401).json({ ok: false });
}
