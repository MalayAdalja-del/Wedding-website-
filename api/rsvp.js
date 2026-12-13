// Kankotri Studio guest replies.
// POST /api/rsvp            stores one reply for an invitation (iid).
// GET  /api/rsvp?i=..&k=..  returns every reply for that invitation, only with its secret key.
// The invitation id is derived from the couple's secret key: iid = sha256(key) as hex, first 16 characters.
// Storage: Vercel Blob (private store), called over its REST API so the function needs no packages.
const crypto = require('crypto');

const API = process.env.VERCEL_BLOB_API_URL || 'https://vercel.com/api/blob';
const TOKEN = process.env.BLOB_READ_WRITE_TOKEN;
const IID = /^[0-9a-f]{16}$/, KEY = /^[0-9a-f]{48}$/;
const FOOD = ['Veg', 'Jain', 'Non-veg', 'No preference', ''];

const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);
const hdr = () => ({ authorization: `Bearer ${TOKEN}`, 'x-api-version': '13' });

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  let raw = '';
  for await (const c of req) { raw += c; if (raw.length > 8000) throw new Error('too large'); }
  return JSON.parse(raw || '{}');
}

async function store(iid, reply) {
  const pathname = `rsvp/${iid}/${Date.now()}-${crypto.randomBytes(4).toString('hex')}.json`;
  const r = await fetch(`${API}/?${new URLSearchParams({ pathname })}`, {
    method: 'PUT',
    headers: { ...hdr(), 'x-vercel-blob-access': 'private', 'x-content-type': 'application/json', 'x-add-random-suffix': '0', 'x-allow-overwrite': '0' },
    body: JSON.stringify(reply),
  });
  if (!r.ok) throw new Error(`blob put ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

async function listAll(iid) {
  const blobs = []; let cursor;
  for (let page = 0; page < 20; page++) {
    const q = new URLSearchParams({ prefix: `rsvp/${iid}/`, limit: '1000' });
    if (cursor) q.set('cursor', cursor);
    const r = await fetch(`${API}/?${q}`, { headers: hdr() });
    if (!r.ok) throw new Error(`blob list ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    blobs.push(...(j.blobs || []));
    if (!j.hasMore || !j.cursor) break;
    cursor = j.cursor;
  }
  return blobs;
}

async function readAll(blobs) {
  const out = [];
  for (let i = 0; i < blobs.length; i += 25) {
    const part = await Promise.all(blobs.slice(i, i + 25).map(async b => {
      const u = new URL(b.url); u.searchParams.set('cache', '0');
      const r = await fetch(u, { headers: { authorization: `Bearer ${TOKEN}` } });
      return r.ok ? r.json().catch(() => null) : null;
    }));
    out.push(...part.filter(Boolean));
  }
  return out.sort((a, b) => (b.at || 0) - (a.at || 0));
}

module.exports = async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (!TOKEN) return res.status(500).json({ error: 'storage not configured' });
  try {
    if (req.method === 'POST') {
      const b = await readBody(req);
      const iid = String(b.i || '');
      if (!IID.test(iid)) return res.status(400).json({ error: 'bad invitation' });
      const name = clip(b.name, 80);
      if (!name) return res.status(400).json({ error: 'name required' });
      const reply = {
        at: Date.now(),
        name,
        yes: !!b.yes,
        count: b.yes ? Math.max(1, Math.min(50, parseInt(b.count, 10) || 1)) : 0,
        events: Array.isArray(b.events) ? b.events.slice(0, 12).map(e => clip(e, 40)).filter(Boolean) : [],
        food: FOOD.includes(b.food) ? b.food : '',
        msg: clip(b.msg, 500),
        to: clip(b.to, 60),
      };
      await store(iid, reply);
      return res.status(201).json({ ok: true });
    }
    if (req.method === 'GET') {
      const q = req.query || Object.fromEntries(new URL(req.url, 'http://x').searchParams);
      const i = String(q.i || ''), k = String(q.k || '');
      if (!IID.test(i) || !KEY.test(k) || crypto.createHash('sha256').update(k).digest('hex').slice(0, 16) !== i)
        return res.status(403).json({ error: 'this link is not valid' });
      const replies = await readAll(await listAll(i));
      return res.status(200).json({ replies });
    }
    res.setHeader('allow', 'GET, POST');
    return res.status(405).json({ error: 'method not allowed' });
  } catch (e) {
    console.error('rsvp', e && e.message);
    return res.status(500).json({ error: 'something went wrong, please try again' });
  }
};
