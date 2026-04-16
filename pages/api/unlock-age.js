export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedAge = String(req.body?.age ?? '').replace(/\D/g, '').slice(0, 2);
  const expectedAge = String(process.env.AGE_CODE ?? '').replace(/\D/g, '').slice(0, 2);

  if (!expectedAge) {
    return res.status(503).json({
      ok: false,
      error: 'misconfigured',
      detail: 'Set AGE_CODE in Vercel Project → Settings → Environment Variables (Production).',
    });
  }

  if (submittedAge === expectedAge) {
    return res.status(200).json({ ok: true });
  }

  return res.status(401).json({ ok: false });
}
