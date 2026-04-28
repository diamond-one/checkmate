# Deployment notes

Run locally with:

```bash
npm start
```

Open http://localhost:8080. Static local mode uses browser TTS fallback.

Deploying to Vercel enables `api/tts.ts` and `/api/tts?text=...` for the Google Translate TTS proxy.

Keep PWA first. Later, wrap with Capacitor for Android once retention, curriculum, and audio flows are proven.
