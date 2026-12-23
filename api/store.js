// Where Studio's videos live (private Vercel Blob store). Hands out short-lived links; the files never pass through here.
// POST {op: put|get|del|used, paths} with x-texts-key, which the Studio backend checks.
import { issueSignedToken, presignUrl, del, list } from '@vercel/blob';
const WHO = 'https://idytdivcsiezvigaihyo.supabase.co/functions/v1/maker', OK = /^(raw|out)\/\d+\/[\w-]+(\.[\w-]+){1,3}$/;
let good = '', till = 0; const tokens = {};
async function allowed(k) { if (!k || k.length > 200) return false; if (k === good && Date.now() < till) return true; const r = await fetch(WHO, { method: 'POST', headers: { 'content-type': 'application/json', 'x-texts-key': k }, body: '{"mode":"who"}' }).catch(() => null); if (!r || !r.ok || (await r.json().catch(() => ({}))).role !== 'app') return false; good = k; till = Date.now() + 6e5; return true; }
async function token(op) { const t = tokens[op]; if (t && t.validUntil > Date.now() + 13 * 36e5) return t; return tokens[op] = await issueSignedToken({ pathname: '*', operations: [op], validUntil: Date.now() + 24 * 36e5, ...(op === 'put' ? { maximumSizeInBytes: 2e9 } : {}) }); }
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store'); if (req.method !== 'POST') return res.status(405).json({ error: 'post only' });
  if (!(await allowed(String(req.headers['x-texts-key'] || '')))) return res.status(401).json({ error: 'not allowed' });
  const { op, paths = [] } = req.body || {}; if (!Array.isArray(paths) || paths.length > 200 || !paths.every((p) => typeof p === 'string' && OK.test(p))) return res.status(400).json({ error: 'bad path' });
  try {
    if (op === 'put' || op === 'get') { const t = await token(op), validUntil = Date.now() + 12 * 36e5; return res.json({ urls: await Promise.all(paths.map(async (pathname) => (await presignUrl(t, { operation: op, pathname, access: 'private', validUntil, ...(op === 'put' ? { addRandomSuffix: false, allowOverwrite: true, maximumSizeInBytes: 2e9 } : {}) })).presignedUrl)) }); }
    if (op === 'del') { if (paths.length) await del(paths); return res.json({ ok: true }); }
    if (op === 'used') { let n = 0, cursor; do { const l = await list({ cursor, limit: 1000 }); n += l.blobs.reduce((a, b) => a + b.size, 0); cursor = l.hasMore ? l.cursor : null; } while (cursor); return res.json({ mb: n / 1048576 }); }
    return res.status(400).json({ error: 'bad op' });
  } catch (e) { return res.status(500).json({ error: String(e && e.message || e).slice(0, 200) }); }
}
