async function notifyViaResend({ wish, slot, resendKey, to, from }) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Alice BD — birthday wish (${slot} of 2)`,
      text: wish,
    }),
  });
  if (!r.ok) {
    const detail = await r.text().catch(() => '');
    console.error('birthday-wish Resend', r.status, detail);
  }
  return r.ok;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const submittedCode = String(req.body?.code ?? '').replace(/\D/g, '').slice(0, 4);
  const expectedCode = String(process.env.ANNIVERSARY_CODE ?? '').replace(/\D/g, '').slice(0, 4);

  if (!expectedCode) {
    return res.status(503).json({
      ok: false,
      error: 'misconfigured',
      detail: 'Set ANNIVERSARY_CODE in Vercel environment variables.',
    });
  }

  if (submittedCode !== expectedCode) {
    return res.status(401).json({ ok: false });
  }

  const slot = Number(req.body?.slot);
  if (slot !== 1 && slot !== 2) {
    return res.status(400).json({ ok: false, error: 'Invalid slot' });
  }

  const wish = String(req.body?.wish ?? '').trim().slice(0, 4000);
  if (!wish) {
    return res.status(400).json({ ok: false, error: 'Empty wish' });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.WISH_NOTIFY_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!resendKey || !notifyEmail || !fromEmail) {
    console.warn(
      'birthday-wish: set RESEND_API_KEY, WISH_NOTIFY_EMAIL, and RESEND_FROM_EMAIL (Resend email)',
    );
    return res.status(503).json({ ok: false, error: 'Email notify not configured' });
  }

  try {
    const ok = await notifyViaResend({ wish, slot, resendKey, to: notifyEmail, from: fromEmail });
    if (!ok) {
      return res.status(502).json({ ok: false, error: 'Email notify failed' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('birthday-wish', err);
    return res.status(502).json({ ok: false, error: 'Email notify failed' });
  }
}
