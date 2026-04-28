# Backend Architecture Plan

## Recommended stack

- Frontend: PWA now, Capacitor Android wrapper later.
- Hosting: Vercel or equivalent serverless platform.
- Auth/database: Supabase or Firebase.
- Database: PostgreSQL if using Supabase.
- Storage: object storage for generated/cached audio.
- Payments: Stripe for subscription after the learning loop is validated.

## Minimum backend objects

- users
- learner_profiles
- progress_events
- phrase_memory
- completed_lessons
- milestones
- assessment_results
- audio_cache
- content_versions

## TTS endpoint

The current endpoint is `api/tts.ts`. It proxies requests to Google Translate TTS:

```ts
const googleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=cs&client=tw-ob&q=${encodeURIComponent(text as string)}`;
```

For production, add:

- rate limiting
- cache headers
- content-length limits
- phrase allowlist or signed requests
- monitoring for failed provider calls
- stored audio cache for high-frequency phrases

## Sync strategy

Local-first remains valuable. The app should work offline and sync when available.

Suggested model:

1. Write local event immediately.
2. Queue event if offline.
3. Sync events to backend when online.
4. Backend recomputes durable learner state.
5. Client reconciles newer server state with local pending events.

## Privacy

Progress data is personal but not highly sensitive. Still, the app should clearly explain:

- what learning data is stored
- whether audio recordings are stored
- whether AI roleplay transcripts are stored
- how to delete account/progress
