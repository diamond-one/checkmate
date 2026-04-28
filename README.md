# CzechMate PWA

CzechMate is a local-first PWA for practical Czech learning built around Prague life, family Czech, skatepark conversation, and residency preparation.

## Current status

Version: `0.10.0`

This is a beta-to-release-candidate foundation build. It is usable locally, installable as a PWA, and contains a validated 90-day beginner path, controlled roleplays, fuzzy Czech lookup, review, progress tracking, and Google TTS proxy support.

## Run locally

```bash
python3 -m http.server 8080
```

Open:

```text
http://localhost:8080
```

Static local mode falls back to browser Czech TTS because `/api/tts` is only available when deployed to a serverless host.

## Run checks

```bash
npm test
```

Or:

```bash
npm run check
```

## Google Czech TTS

The app calls:

```text
/api/tts?text=...
```

The serverless endpoint lives at:

```text
api/tts.ts
```

It proxies Czech speech through Google Translate TTS using `tl=cs`. Deploy to Vercel or another serverless host to enable it. Static hosting still works with browser speech fallback.

## Important folders

- `content/` exported curriculum catalogs for audit/review
- `docs/` product, validation, backend, and content governance docs
- `tests/` content and release-readiness tests
- `supabase/schema.sql` draft sync/account schema
- `api/tts.ts` Google TTS proxy

## Next major work

1. Load curriculum from `content/*.json` instead of embedded JS constants.
2. Add backend accounts and progress sync.
3. Replace prototype speech checks with pronunciation scoring.
4. Add production notifications.
5. Native Czech speaker review of all content.


## Version 0.11.0 additions

- Audio Lab for Google TTS proxy probing and manifest export.
- `content/audio_manifest.json` generated from unique Czech phrases.
- Backend health and progress sync endpoints.
- Supabase `user_progress` and `content_reviews` schema additions.
- In-app Backend Sync view.
- In-app Completion Roadmap view.
- Additional readiness tests for backend and audio manifest.

Run all checks:

```bash
npm run check
```

Generate the audio manifest:

```bash
npm run audio:manifest
```
