export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const { password } = req.body || {};
  if (password === process.env.ADMIN_PASSWORD) {
    return res.json({ ok: true });
  }
  return res.status(401).json({ ok: false });
}
