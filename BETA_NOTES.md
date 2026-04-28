# CzechMate beta notes v0.9.0

This pass moves the app from a functional MVP toward a learning-complete beta.

## Added

- Smart Session entry point that chooses due review first when enough phrases are due, otherwise starts the next incomplete lesson in the selected track.
- Beginner Assessment view with baseline scoring and recommended focus track.
- Content Library view for searching lessons and phrases, launching lessons, and exporting a CSV.
- 12 additional lesson packs focused on bedtime, school pickup, pharmacy, weather, tickets, skate plans, injury checks, residency details, pronunciation, and memory anchors.
- 2 additional controlled roleplays: bedtime and pharmacy.
- 11 additional fuzzy-Czech lookup entries.
- Beta validation test to ensure the new flows and content are present.

## Still needed before launch

- Real backend accounts and sync.
- Production speech recognition/pronunciation scoring.
- Push notification backend.
- Cached Google TTS audio files rather than request-time proxy only.
- Admin CMS for curriculum editing.
- Native Czech speaker review of every phrase and scenario.
