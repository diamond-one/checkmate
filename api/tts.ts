import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const text = String(req.query.text || req.query.q || '').slice(0, 220);
  if (!text) return res.status(400).json({ error: 'Missing text query parameter' });
  const googleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=cs&client=tw-ob&q=${encodeURIComponent(text)}`;
  try {
    const upstream = await fetch(googleUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 CzechMate PWA',
        'Referer': 'https://translate.google.com/'
      }
    });
    if (!upstream.ok || !upstream.body) return res.status(upstream.status).json({ error: 'TTS upstream failed' });
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    const buffer = Buffer.from(await upstream.arrayBuffer());
    return res.status(200).send(buffer);
  } catch (error) {
    return res.status(500).json({ error: 'TTS proxy failed' });
  }
}
