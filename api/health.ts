import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  const hasSupabase = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  return res.status(200).json({
    status: hasSupabase ? 'ready' : 'local-only',
    version: '0.11.0',
    supabase: hasSupabase,
    tts: true,
    timestamp: new Date().toISOString()
  });
}
