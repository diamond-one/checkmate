# Audio pipeline

CzechMate currently uses a Google Translate TTS proxy for Czech audio.

## Runtime behavior

1. The frontend calls `/api/tts?text=<Czech phrase>`.
2. `api/tts.ts` proxies the request to Google's public TTS endpoint using `tl=cs`.
3. The response is cached by HTTP headers.
4. If the endpoint is unavailable, the frontend falls back to browser `speechSynthesis` with `cs-CZ`.

## Audio Lab

The in-app Audio Lab probes current-track clips or the first 120 clips and records how many succeed. It can export an audio manifest for pre-generation or QA.

## Manifest

`content/audio_manifest.json` is generated from unique Czech phrases in `content/lessons.json`.

Run:

```bash
npm run audio:manifest
```

## Production replacement path

Google TTS is acceptable for early testing, but launch-quality audio should eventually use native Czech speaker recordings for core lessons, especially pronunciation and listening comprehension.
