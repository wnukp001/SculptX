// Emails each enquiry to Sculpt X through their own Google Workspace mailbox.
// Vercel environment variables:
//   GMAIL_USER           required, the full address of the mailbox that sends, e.g. info@sculptx.co.uk
//   GMAIL_APP_PASSWORD   required, a Google app password for that mailbox (not its normal password)
//   ENQUIRY_TO           optional, defaults to info@sculptx.co.uk
import nodemailer from 'nodemailer';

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

  const { GMAIL_USER, GMAIL_APP_PASSWORD, ENQUIRY_TO = 'info@sculptx.co.uk' } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) { console.error('Enquiry email is not configured'); return res.status(500).json({ error: 'Not configured' }); }

  try {
    const mail = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: !process.env.SMTP_HOST, // SMTP_HOST is only for local tests
      auth: { user: GMAIL_USER.trim(), pass: GMAIL_APP_PASSWORD.replace(/\s+/g, '') },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 8000,
    });
    await mail.sendMail({
      from: { name: 'Sculpt X website', address: GMAIL_USER.trim() },
      to: ENQUIRY_TO,
      ...(email && { replyTo: { name, address: email } }),
      subject: `Website enquiry: ${name}`,
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not given'}\n\n${message}`,
    });
    return done();
  } catch (e) {
    console.error('Enquiry email was not sent', e?.code, e?.responseCode);
    return res.status(502).json({ error: 'Not sent' });
  }
}
