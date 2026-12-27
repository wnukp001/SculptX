// Emails each enquiry to Sculpt X through Resend (resend.com).
// Vercel environment variables:
//   RESEND_API_KEY   required
//   ENQUIRY_FROM     required, an address on a domain verified in Resend, e.g. "Sculpt X website <website@sculptx.co.uk>"
//   ENQUIRY_TO       optional, defaults to info@sculptx.co.uk
const clean = (v, max) => String(v ?? '').trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }

  let b;
  try { b = req.body || {}; } catch { return res.status(400).json({ error: 'Bad request' }); }
  const wantsJson = (req.headers.accept || '').includes('application/json');
  const done = () => (wantsJson ? res.status(200).json({ ok: true }) : res.redirect(303, '/thank-you'));

  if (b.website) return done(); // Hidden field: only bots fill it in.

  const name = clean(b.name, 120).replace(/[\r\n]+/g, ' ');
  const phone = clean(b.phone, 40);
  const email = clean(b.email, 200);
  const message = clean(b.message, 4000);
  if (!name || !phone || !message || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return res.status(400).json({ error: 'Please check the form' });

  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO = 'info@sculptx.co.uk' } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_FROM) { console.error('Enquiry email is not configured'); return res.status(500).json({ error: 'Not configured' }); }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [ENQUIRY_TO],
        ...(email && { reply_to: email }),
        subject: `Website enquiry: ${name}`,
        text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not given'}\n\n${message}`,
      }),
    });
    if (!r.ok) { console.error('Resend refused the email', r.status); return res.status(502).json({ error: 'Not sent' }); }
    return done();
  } catch (e) {
    console.error('Resend could not be reached', e?.message);
    return res.status(502).json({ error: 'Not sent' });
  }
}
