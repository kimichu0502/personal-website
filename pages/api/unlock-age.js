export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedAge = String(req.body?.age ?? '').replace(/\D/g, '').slice(0, 2);
  const expectedAge = String(process.env.AGE_CODE ?? '').replace(/\D/g, '').slice(0, 2);

  if (!expectedAge) {
    return res.status(500).json({ ok: false, error: 'Missing AGE_CODE' });
  }

  if (submittedAge === expectedAge) {
    return res.status(200).json({ ok: true });
  }

  return res.status(401).json({ ok: false });
}
