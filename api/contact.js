// Contact + newsletter endpoint.
// Protection layers: Vercel firewall rate limit on /api/contact (edge, per IP),
// plus the checks below (origin, honeypot, fill-time, validation, per-instance limit).

const ALLOWED_HOSTS = new Set(['hulmeheights.com', 'www.hulmeheights.com']);
const MIN_FILL_MS = 2500;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map(); // best-effort, per warm instance

const EMAIL_RE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[A-Za-z]{2,24}$/;

function hostOf(v) {
  try { return new URL(v).hostname; } catch { return ''; }
}

// Shared limit across all server instances, stored in Supabase (IP is hashed there).
// The publishable key is public by design; it can only call rate_hit.
const SB_URL = 'https://idytdivcsiezvigaihyo.supabase.co';
const SB_PUB = 'sb_publishable_uiLkemalDmxqHgDptM_afA_eb9x9buB';
async function sharedAllowed(ip) {
  try {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/rate_hit`, {
      method: 'POST',
      headers: { apikey: SB_PUB, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_scope: 'contact', p_who: ip, p_window_s: 600, p_limit: 5 }),
      signal: AbortSignal.timeout(2500),
    });
    if (!r.ok) return true;
    return (await r.json()) !== false;
  } catch {
    return true; // if Supabase is unreachable, the per-instance limit still applies
  }
}

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Only accept posts made from the site itself.
  const origin = hostOf(req.headers.origin || req.headers.referer || '');
  // (On a Vercel preview, that preview's own address counts too, so changes can be tested before they go live.)
  const ownPreview = process.env.VERCEL_ENV === 'preview' && origin && origin === req.headers.host;
  if (!ALLOWED_HOSTS.has(origin) && !ownPreview) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  if (limited(ip) || !(await sharedAllowed(ip))) {
    return res.status(429).json({ error: 'Too many requests, try again later' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const { name, email, message, type, website, t } = body;

  // Bot tests: hidden field filled in, or form sent faster than a person could.
  // Answer as if it worked so bots learn nothing.
  if ((website && String(website).length) || !(Number(t) >= MIN_FILL_MS)) {
    return res.status(200).json({ success: true });
  }

  const cleanEmail = String(email || '').trim();
  if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 254) {
    return res.status(400).json({ error: 'Please enter a valid email' });
  }

  // Emails go out from the haydon@hulmeheights.com mailbox, through the Supabase site-contact function.
  const send = async (payload) => {
    try {
      return (await fetch(`${SB_URL}/functions/v1/site-contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, email: cleanEmail, ...payload }),
        signal: AbortSignal.timeout(20000),
      })).ok;
    } catch {
      return false;
    }
  };

  if (type === 'contact') {
    const cleanName = String(name || '').trim().slice(0, 100);
    const cleanMsg = String(message || '').trim().slice(0, 5000);
    if (!cleanName || !cleanMsg) return res.status(400).json({ error: 'Please fill all fields' });

    const ok = await send({ name: cleanName, message: cleanMsg });
    return ok
      ? res.status(200).json({ success: true })
      : res.status(500).json({ error: 'Failed to send' });
  }

  if (type === 'subscribe') {
    // Keep adding signups to the Resend list, but never lose one if Resend is down: Haydon is emailed either way.
    const API_KEY = process.env.RESEND_API_KEY;
    if (API_KEY) {
      try {
        const auth = { 'Authorization': `Bearer ${API_KEY}` };
        const list = await (await fetch('https://api.resend.com/audiences', { headers: auth })).json();
        const audienceId = list?.data?.[0]?.id;
        if (audienceId) {
          await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
            method: 'POST',
            headers: { ...auth, 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: cleanEmail, unsubscribed: false }),
          });
        }
      } catch { /* the email below still reaches Haydon */ }
    }

    const ok = await send({});
    return ok
      ? res.status(200).json({ success: true })
      : res.status(500).json({ error: 'Failed to send' });
  }

  return res.status(400).json({ error: 'Unknown request' });
}
