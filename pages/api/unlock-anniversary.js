export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedCode = String(req.body?.code ?? '').replace(/\D/g, '').slice(0, 4);
  const expectedCode = String(process.env.ANNIVERSARY_CODE ?? '').replace(/\D/g, '').slice(0, 4);

  if (!expectedCode) {
    return res.status(500).json({ ok: false, error: 'Missing ANNIVERSARY_CODE' });
  }

  if (submittedCode === expectedCode) {
    return res.status(200).json({ ok: true });
  }

  return res.status(401).json({ ok: false });
}
