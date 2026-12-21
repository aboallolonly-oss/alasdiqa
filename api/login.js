
export default function handler(req, res) {
  const ADMIN_PASSWORD = 'sameer@#'; // غير الرقم السري هنا
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const password = (body?.password || '').toString().trim();
  if (password === ADMIN_PASSWORD) {
    return res.json({ ok: true });
  }
  return res.status(401).json({ ok: false });
}

