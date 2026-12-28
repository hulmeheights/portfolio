// Opens the Night Shift for someone who has paid: /api/pack?k=<order token>
// The first browser is let in and remembered with a cookie. A new one needs a code, which only goes to the buyer's email (see enter() in the learn function)
import { randomBytes } from 'node:crypto';
import pack from './_pack.js';
const API = 'https://idytdivcsiezvigaihyo.supabase.co/functions/v1/learn';
const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const note = (t, p) => `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${t}</title><style>input,button{font:600 18px system-ui;border-radius:10px;border:0;padding:15px 18px;width:100%;box-sizing:border-box;margin:0 0 12px}input{background:#f0efe9;color:#111;letter-spacing:.2em}button{background:#ff7a1a;color:#140800;cursor:pointer}button.q{background:#222;color:#f0efe9}</style><body style="background:#0a0a0a;color:#f0efe9;font:18px/1.6 system-ui;max-width:560px;margin:0 auto;padding:80px 24px"><h1 style="font-size:32px;line-height:1.15">${t}</h1>${p}<p><a style="color:#ff7a1a" href="https://hulmeheights.com/learn/">hulmeheights.com/learn</a></p>`;
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('X-Robots-Tag', 'noindex'); res.setHeader('Referrer-Policy', 'no-referrer');
  const k = String(req.query.k || ''); if (!/^[a-f0-9]{36}$/.test(k)) return res.status(404).send(note('That link is not right', '<p>Open the link in the email I sent you after you paid.</p>'));
  const had = (/(?:^|;\s*)ns=([a-f0-9]{36})/.exec(req.headers.cookie || '') || [])[1], dev = had || randomBytes(18).toString('hex'), f = req.method === 'POST' ? req.body || {} : {};
  if (req.method === 'POST' && req.headers.origin && !/^https:\/\/(www\.)?hulmeheights\.com$/.test(req.headers.origin)) return res.status(403).send(note('Not allowed', ''));
  res.setHeader('Set-Cookie', `ns=${dev}; Path=/api/pack; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax`);
  const body = { pack: k, dev, ua: String(req.headers['user-agent'] || '').slice(0, 200), ...(f.code ? { code: String(f.code).slice(0, 12) } : f.send ? { send: true } : {}) };
  for (let i = 0; i < 3; i++) {
    const d = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json()).catch(() => ({}));
    if (d.ok) { if (req.method === 'POST') { res.setHeader('Location', `/api/pack?k=${k}`); return res.status(303).end(); }
      return res.status(200).send(pack.replace(/<\/body>(?![\s\S]*<\/body>)/, () => `<p style="max-width:680px;margin:0 auto;padding:28px 24px 60px;font:14px/1.5 system-ui;opacity:.75;text-align:center">This portal belongs to ${esc(d.email)}. It's for you to use, not to share or sell on.</p></body>`)); }
    if (d.paid) return res.status(200).send(note("New device? Let's check it's you", `<p>This portal belongs to one person, so I check the first time it's opened somewhere new. The code goes to <b>${esc(d.to)}</b>.</p>${d.say ? `<p style="color:#ffb27a">${esc(d.say)}</p>` : ''}${d.full ? '' : `${d.sent ? '<form method="post"><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="6-digit code" aria-label="6-digit code" required autofocus><button>Open my portal</button></form>' : ''}<form method="post"><button name="send" value="1" class="${d.sent ? 'q' : ''}">${d.sent ? 'Send another code' : 'Email me a code'}</button></form>`}`));
    if (i < 2 && req.method !== 'POST') await new Promise((r) => setTimeout(r, 1500));
  }
  return res.status(402).send(note('Your payment has not come through yet', '<p>It can take a minute. Refresh this page, and if it still does not open, email haydon@hulmeheights.com and I will sort it.</p>'));
}
