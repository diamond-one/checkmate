# Changelog

## 0.11.0

- Added Audio Lab and audio manifest workflow.
- Added backend health and progress sync endpoints.
- Added Supabase sync/content-review schema additions.
- Added Sync and Completion Roadmap in-app screens.
- Added backend readiness and audio manifest validation tests.
- Updated service worker cache to include content JSON and audio manifest.

# CzechMate Changelog

## 0.8.0

- Expanded curriculum from 32 to 69 lessons.
- Added a 90-day beginner path with review and boss-mission checkpoints.
- Added more Prague, Dad Czech, skatepark, residency, grammar, and pronunciation content.
- Expanded controlled roleplays from 4 to 9 scenarios.
- Expanded Fuzzy Czech dictionary to 51 rough-heard entries.
- Added current-track Google TTS proxy cache/probe action.
- Strengthened content validation tests.
- Added Vercel deployment config for the TTS endpoint.

## 0.7.0

- Added full lesson previews, milestone tracking, session history, spaced review, notification flow, import/export, and Google TTS proxy support.

## 0.10.0 - Release-candidate foundation pass

- Added Launch QA view inside the app.
- Exported embedded curriculum into `content/*.json` for auditability.
- Added release-candidate, validation, backend, and content-governance docs.
- Added Supabase draft schema for future accounts/sync.
- Added content summary script.
- Added launch-readiness test and updated `npm test`.
- Kept local-first PWA behavior and Google TTS proxy fallback model.
