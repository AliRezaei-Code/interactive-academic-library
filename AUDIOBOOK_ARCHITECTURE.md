# Audiobook & Lecture Architecture

## Goal

Every implemented chapter has a **dedicated spoken lecture** — not a text-to-speech rendering of the written chapter. Narration scripts teach conversationally for a listener away from the screen, then synchronise with equations, transcripts and live widgets when the learner is at a computer.

Current totals: **116 lectures · 1,700 segments · 279,776 words · ~1,865.2 min estimated at 150 wpm**. Of these, **14 have generated MP3s** with verified timestamps totaling 185.05 min and 63.54 MB (all 14 original reference modules); the **102 newer lectures are narration-ready** and play through the browser SpeechSynthesis voice until audio is generated (see `AUDIOBOOK_MANIFEST.json`, `AUDIOBOOK_PROGRESS.json`, `AUDIO_QUALITY_REPORT.md`).

## 1. Structured narration (`src/content/books/<book>/narration/<lecture>.json`)

```json
{
  "lectureId": "least-action",
  "bookId": "landau-mechanics",
  "chapterId": "least-action",
  "title": "The Principle of Least Action",
  "description": "…",
  "voice": "en_US-ryan-medium",
  "voiceSettings": { "lengthScale": 1.42, "noiseScale": 0.55, "noiseW": 0.7 },
  "segments": [
    {
      "id": "s04-euler-lagrange",
      "title": "From stationarity to the Euler–Lagrange equation",
      "track": "rigor",
      "concepts": ["euler-lagrange", "least-action"],
      "equation": "\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot q_i} - \\frac{\\partial L}{\\partial q_i} = 0",
      "widget": "ActionExplorer",
      "controls": {
        "proof": "…optional markdown/math supplement…",
        "why": "…", "example": "…", "notation": "…", "ai": "…", "prerequisites": "…"
      },
      "text": "Spoken narration in natural language, with every symbol said in words."
    },
    {
      "id": "s10-recall-q1", "track": "recall", "title": "Active recall: …",
      "recall": { "question": "…", "answer": "…" },
      "text": "Active recall. Pause the lecture and answer: …"
    }
  ]
}
```

**Tracks:** `opening`, `intuition`, `rigor`, `example`, `misconception`, `research`, `recall`, `synthesis`, `revision`. A recall **question** segment carries a `recall` object; the following `recall` track segment supplies the spoken answer. The player pauses for `recallPause` seconds (default 12, configurable 2–120 in the store) before advancing from a question segment. Scripts are independent of generated audio; content hashes make audio reproducible.

## 2. Listening modes

`src/engine/audio/modes.ts` filters segments from the same script:

| Mode | Tracks included |
|---|---|
| Complete lecture | all |
| Intuition first | opening, intuition, example, synthesis |
| Mathematical rigour | opening, rigor, example, misconception, synthesis |
| AI & research | opening, research, synthesis |
| Revision | revision, synthesis |
| Active recall | recall |

Changing mode seeks to the next included segment (or the first), never plays excluded segments, and keeps the same audio file. If a mode has no segments for a lecture, the UI explains and suggests Complete.

## 3. Audio generation pipeline (`scripts/generate_audio.py`)

1. Read narration JSON; compute per-segment hash `sha256(provider, voice, settings, text)`.
2. Synthesise only missing/changed segments via `scripts/tts_providers.py` (default Piper medium voice) into `.audio-cache/<hash>.wav`.
3. Measure WAV durations, concatenate with `0.55 s` silences (plus trailing breath), record exact `start`/`end` per segment.
4. Encode mono MP3 `48 kbps`, `22.05 kHz` with FFmpeg `loudnorm=I=-18:TP=-1.5:LRA=11` to `public/audio/<bookId>/<lectureId>.mp3`.
5. Write `public/audio/<bookId>/<lectureId>.json`:
   `{ lectureId, bookId, chapterId, provider, voice, duration, wavDuration, gapSeconds, contentHash, generatedAt, segments: [{id,start,end,duration,hash}] }`.
6. If `contentHash` matches an existing timestamps file and both files exist, skip unless `--force`. Editing one paragraph regenerates only that segment and the final encode.

`npm run sync` then attaches audio availability, duration and timestamps to each module in `src/content/generated/library.json`.

## 4. Playback engine (`AudioPlayerProvider`)

`src/components/audiobook/AudioPlayerContext.tsx` is the headless engine; `useAudioPlayer()` exposes state/actions.

- **Generated audio mode (`<audio>`):** the MP3 is loaded once per lecture. `timeupdate` updates the store, determines the active segment from timestamps, skips over segments excluded by the current listening mode, enforces `repeat='one'` on the current segment, handles recall pauses at the end of question segments, and advances to the next lecture at the end when autoplay is on. Position persists every 1.2 s and on pause/unmount/beforeunload.
- **Browser fallback (`SpeechSynthesis`):** used when a lecture has narration but no generated MP3. Speaks segments in queue order with rate/volume, tracks estimated timeline, handles recall pauses, repeat and next-lecture transitions. Pause/resume uses `speechSynthesis.pause()/resume()`. OS voices vary; there are no word-level timestamps and no downloadable files.
- **Queue:** explicit queue of lectures from the store; if empty, next/previous and autoplay traverse all lectures with narration in library order. `autoplayNext` defaults on.
- **Seeking / skip:** slider maps to `audio.currentTime`; ±15 s; transcript segment click calls `playSegment` (switching to Complete mode if the segment is filtered out).
- **Recall pause:** after a recall question's audio we pause at segment end and show a countdown chip; play button/toggle skips the pause.
- **Sleep timer:** 5–60 min; pauses audio and clears timer at expiry; remaining time updates every 500 ms.
- **Media Session API:** metadata, play/pause/seekbackward/seekforward/previoustrack/nexttrack/seekto handlers and position state are set when supported.
- **Keyboard shortcuts:** Space toggles play/pause, ←/→ skip 15 s, when focus is not in a form/button/link/overlay. Search palette shortcut ⌘K/Ctrl K is handled globally.
- **Persistence:** `theoria-audio-v1` stores current lecture, queue, listening mode, recall pause duration, segment, currentTime, rate, volume, repeat, autoplay, transcript/auto-follow flags, per-lecture positions, bookmarks, sleep timer end, recent lectures.

## 5. Player UI

`GlobalAudioPlayer.tsx` renders a fixed bottom bar over all routes: cover monogram, book/lecture/segment titles, transport, seek bar, recall chip, generated/browser badge, repeat, speed select (0.5×–3×), volume, bookmark timestamp, sleep timer panel, queue panel and transcript link. `App` adds bottom padding when a lecture is loaded. On mobile the transport and seek row stack; queue/sleep/transcript controls remain accessible through the lecture page.

## 6. Lecture page & synchronisation

`/lecture/:bookId/:chapterId`:

- Opening the page calls `playLecture(..., {autoplay:false})` if it is not already current, so the persistent player appears paused.
- View modes: **Transcript + visuals** (default), **Transcript only**, **Audio only**. Audio-only is designed for eyes-closed listening and shows the current segment title and equation.
- Transcript: searchable, automatically scrolls to the active segment, highlights the active segment, dims segments outside the current listening mode, shows timestamps/durations, equation, recall question + model answer, and a "Play from here" button per segment.
- **Synchronised visual pane:** each segment may name a registered widget (`widget`) and/or `equation`. With auto-follow on, the visual switches with the lecture. Any pointer-down inside the widget wrapper pins the current visual (auto-follow off) so learner-manipulated parameters are not overwritten; "Resume sync" re-enables following.
- **Intelligent lecture controls:** per segment, contextual buttons appear when content exists: Why does this work?, Show proof, Show example, Explain notation (equation + module definitions), AI & research connection, Review prerequisites, Open full chapter. Defaults come from pre-generated narration `controls` or module metadata — no live AI is required.
- **Bookmarks:** lecture page lists timestamped bookmarks; the player bar also bookmarks the current timestamp. Playback from a bookmark calls `playLecture` with `time`.
- **Download:** when generated audio exists, a download link points to `/audio/...mp3` with a friendly filename.

## 7. Validation (`scripts/validate_audiobooks.py`)

Checks and records in `AUDIOBOOK_MANIFEST.json`, `AUDIOBOOK_PROGRESS.json`, `AUDIO_QUALITY_REPORT.md`:

- narration exists for every implemented module and is non-orphaned;
- MP3 decodes with FFmpeg, duration matches timestamps, file size storage total;
- timestamp segment count & IDs equal narration order, monotonic, within duration, silence gaps >= 0.35 s;
- peak and mean volume via FFmpeg `volumedetect`; clipping warning if peak > −0.05 dB;
- status per lecture: `audio-generated`, `narration-ready`, or `audio-qa-failed` (plus stage definitions in `AUDIOBOOK_PROGRESS.json`).

`--require-all-audio` exits non-zero if any implemented chapter lacks validated audio. The current build has **14/116 generated lectures** (the 14 complete modules); the 102 `implemented` modules are narration-ready with browser-voice playback, so `--require-all-audio` reports the 102 missing MP3s until audio is generated for them.

## 8. Offline listening & limitations

- **Downloads:** individual lecture MP3s are static files and can be downloaded from the lecture page. Every generated MP3 is in `dist/audio/...` on build.
- **Offline playback:** once downloaded/cached by the browser, files play locally. There is **no service-worker PWA cache** — automatic whole-library offline caching and M4B export with chapter markers are remaining work, not claimed features.
- **Browser synthesis** cannot be exported and has no word-level timestamps.
- **Kokoro/OpenAI-compatible providers** are supported by the provider abstraction but not exercised in this offline build (see `TTS_PROVIDER_GUIDE.md`).
- Narration text is validated automatically for structure and absence of raw LaTeX; a human listening pass is recommended before public release.
