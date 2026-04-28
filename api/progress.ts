import type { VercelRequest, VercelResponse } from '@vercel/node';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST' && req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  if (!SUPABASE_URL || !SERVICE_KEY) return res.status(503).json({ error: 'Supabase not configured', status: 'local-only' });
  const authHeader = { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json' };
  if (req.method === 'GET') {
    const userId = String(req.query.user_id || '').slice(0, 120);
    if (!userId) return res.status(400).json({ error: 'Missing user_id' });
    const url = `${SUPABASE_URL}/rest/v1/user_progress?user_id=eq.${encodeURIComponent(userId)}&select=payload,updated_at&limit=1`;
    const upstream = await fetch(url, { headers: authHeader });
    const data = await upstream.json();
    return res.status(upstream.ok ? 200 : upstream.status).json({ status: upstream.ok ? 'loaded' : 'error', data });
  }
  const { user_id, payload } = req.body || {};
  const userId = String(user_id || '').slice(0, 120);
  if (!userId || !payload) return res.status(400).json({ error: 'Missing user_id or payload' });
  const body = JSON.stringify({ user_id: userId, payload, updated_at: new Date().toISOString() });
  const upstream = await fetch(`${SUPABASE_URL}/rest/v1/user_progress?on_conflict=user_id`, { method: 'POST', headers: { ...authHeader, Prefer: 'resolution=merge-duplicates,return=representation' }, body });
  const data = await upstream.json().catch(() => null);
  return res.status(upstream.ok ? 200 : upstream.status).json({ status: upstream.ok ? 'saved' : 'error', data });
}
