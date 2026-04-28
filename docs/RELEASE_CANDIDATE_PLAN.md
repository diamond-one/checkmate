# CzechMate Release Candidate Plan

## Product thesis

CzechMate teaches practical Czech for an adult living in Prague who needs the language for family life, social life, skating, and long-term residency. The product deliberately avoids generic sentence drills and instead teaches Czech through short, realistic missions.

## Current release target

This build is a beta-to-release-candidate pass. It is not yet a commercial launch, but it now contains a stronger product shell, exported content catalogs, launch QA, validation tests, and a clearer backend path.

## Completion definition for a real v1

A v1 app is complete when it can reliably support a beginner through at least 90 days of learning and prove that the learner is retaining useful Czech outside the app.

Required gates:

1. Installable PWA works offline after first load.
2. 90-day curriculum exists and is validated.
3. Review scheduling distinguishes recognition, production, speaking, and listening.
4. Google TTS proxy works in deployed environments.
5. Browser fallback audio works in static/local environments.
6. Progress can be exported/imported.
7. Milestones and assessment persist locally.
8. Content can be audited outside the app.
9. A Czech speaker reviews the curriculum.
10. A backend sync plan exists before public subscription launch.

## Next engineering priorities

1. Move lesson data from embedded constants to versioned content JSON loaded at runtime.
2. Add a backend with accounts, sync, and progress storage.
3. Convert notification permission into scheduled reminders via push backend or Android wrapper.
4. Add real pronunciation scoring rather than only speech-recognition matching.
5. Add an admin/content workflow for reviewing and publishing lessons.

## Next learning priorities

1. Add native-speaker Czech audio QA for all core phrases.
2. Expand listening clips with slow, normal, and noisy variants.
3. Build a complete Dad Czech track through toddler, school, doctor, and children’s books.
4. Build a more formal residency track aligned to A2 exam-style tasks.
5. Add roleplay difficulty tiers so conversations can expand as the learner improves.
