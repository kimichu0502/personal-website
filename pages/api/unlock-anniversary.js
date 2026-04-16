export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedCode = String(req.body?.code ?? '').replace(/\D/g, '').slice(0, 4);
  const expectedCode = String(process.env.ANNIVERSARY_CODE ?? '').replace(/\D/g, '').slice(0, 4);

  if (!expectedCode) {
    return res.status(503).json({
      ok: false,
      error: 'misconfigured',
      detail: 'Set ANNIVERSARY_CODE in Vercel Project → Settings → Environment Variables (Production).',
    });
  }

  if (submittedCode === expectedCode) {
    return res.status(200).json({ ok: true });
  }

  return res.status(401).json({ ok: false });
}
