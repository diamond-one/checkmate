# CzechMate 0.11.0 release notes

This pass moves CzechMate from release-candidate foundation toward a deployable beta architecture.

## Added

- Audio Lab for testing Google TTS proxy availability.
- Downloadable/generated audio manifest for unique Czech clips.
- Backend health endpoint.
- Progress sync endpoint backed by Supabase REST when configured.
- Supabase schema additions for `user_progress` and `content_reviews`.
- Sync diagnostics screen.
- Completion Roadmap screen.
- Backend and audio validation tests.

## Still remaining before complete app

- Real auth.
- Production multi-device sync.
- Push notification scheduling.
- Native Czech audio review/replacement.
- Pronunciation scoring.
- Teacher/native speaker content QA.
- Payments and legal docs.
