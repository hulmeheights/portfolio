// Opens the Night Shift Pack for someone who has paid: /api/pack?k=<order token>
import pack from './_pack.js';
const API = 'https://idytdivcsiezvigaihyo.supabase.co/functions/v1/learn';
const note = (t, p) => `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${t}</title><body style="background:#0a0a0a;color:#f0efe9;font:18px/1.6 system-ui;max-width:560px;margin:0 auto;padding:80px 24px"><h1 style="font-size:32px;line-height:1.15">${t}</h1><p>${p}</p><p><a style="color:#ff7a1a" href="https://hulmeheights.com/learn/">hulmeheights.com/learn</a></p>`;
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('X-Robots-Tag', 'noindex');
  const k = String(req.query.k || ''); if (!/^[a-f0-9]{36}$/.test(k)) return res.status(404).send(note('That link is not right', 'Open the link in the email I sent you after you paid.'));
  for (let i = 0; i < 3; i++) { const d = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pack: k }) }).then((r) => r.json()).catch(() => ({})); if (d.paid) return res.status(200).send(pack); if (i < 2) await new Promise((r) => setTimeout(r, 1500)); }
  return res.status(402).send(note('Your payment has not come through yet', 'It can take a minute. Refresh this page, and if it still does not open, email haydon@hulmeheights.com and I will sort it.'));
}
