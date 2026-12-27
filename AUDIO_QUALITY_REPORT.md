# Audio Quality Report

Generated: 2026-12-27T19:49:51.559908+00:00 by `scripts/validate_audiobooks.py`

## Summary

- Implemented chapters: **14**
- Lectures with narration scripts: **14**
- Lectures with generated audio: **14** (185.05 min, 3.084 h, 63.54 MB at 48 kbps mono MP3)
- Narration-ready (browser voice fallback): **0**
- Narration words: **25,250** (estimated 168.3 min at 150 wpm)
- Validation errors: **0** · warnings: **0**

## Automated checks

Every generated lecture is checked for: MP3 decode errors (`ffmpeg -f null`), segment timestamp count/IDs matching the narration, monotonic times, timestamps within the file duration, silence gaps between segments, and peak/mean volume. Every narration script is separately validated by `scripts/generate_narration.py` for schema, recall coverage, and absence of raw LaTeX in spoken text.

| Lecture | Segments | Words | Est. min | Status | Audio duration | Provider / voice | Mean / peak dB | Decode | Timestamps |
|---|---:|---:|---:|---|---:|---|---|---|---|
| avicenna-infinity · Avicenna's Mapping Argument and the Logic of Infinite Collections | 13 | 1679 | 11.2 | audio-generated | 742.71 s | piper / en_US-ryan-medium | -18.4 / -2.0 | OK | OK |
| calkin-solutions · Lagrangian and Hamiltonian Mechanics: A Solutions Companion | 16 | 2730 | 18.2 | audio-generated | 1205.34 s | piper / en_US-ryan-medium | -18.2 / -1.8 | OK | OK |
| feynman-computation · Reversible Computation and the Thermodynamics of Computing | 13 | 1462 | 9.7 | audio-generated | 655.93 s | piper / en_US-ryan-medium | -18.4 / -1.8 | OK | OK |
| feynman-gravitation · The Principle of Equivalence | 12 | 1430 | 9.5 | audio-generated | 615.78 s | piper / en_US-ryan-medium | -18.4 / -2.0 | OK | OK |
| feynman-lectures-vol1 · Conservation of Energy | 12 | 1178 | 7.9 | audio-generated | 510.56 s | piper / en_US-ryan-medium | -18.3 / -1.5 | OK | OK |
| feynman-lectures-vol2 · Differential Calculus of Vector Fields | 13 | 1569 | 10.5 | audio-generated | 662.05 s | piper / en_US-ryan-medium | -18.2 / -1.4 | OK | OK |
| feynman-lectures-vol3 · Quantum Behavior | 13 | 1516 | 10.1 | audio-generated | 673.36 s | piper / en_US-ryan-medium | -18.4 / -1.6 | OK | OK |
| griffiths-electrodynamics · Vector Analysis | 12 | 1475 | 9.8 | audio-generated | 627.02 s | piper / en_US-ryan-medium | -18.2 / -1.6 | OK | OK |
| griffiths-qm · The Wave Function | 13 | 1610 | 10.7 | audio-generated | 707.74 s | piper / en_US-ryan-medium | -18.2 / -1.7 | OK | OK |
| griffiths-qm-solutions · Introduction to Quantum Mechanics: A Solutions Companion | 20 | 3109 | 20.7 | audio-generated | 1434.44 s | piper / en_US-ryan-medium | -18.3 / -2.0 | OK | OK |
| hamill-lagrangians · The Calculus of Variations | 13 | 1559 | 10.4 | audio-generated | 676.31 s | piper / en_US-ryan-medium | -18.3 / -1.6 | OK | OK |
| landau-fields · The Principle of Relativity and the Spacetime Interval | 14 | 1743 | 11.6 | audio-generated | 729.63 s | piper / en_US-ryan-medium | -18.2 / -1.4 | OK | OK |
| landau-mechanics · The Principle of Least Action | 15 | 2337 | 15.6 | audio-generated | 1006.55 s | piper / en_US-ryan-medium | -18.2 / -1.5 | OK | OK |
| nielsen-chuang · Quantum Circuits: Qubits, Gates, and Entanglement | 15 | 1853 | 12.4 | audio-generated | 855.77 s | piper / en_US-ryan-medium | -18.5 / -1.8 | OK | OK |

## Errors

- None.

## Warnings

- None.

## Known limitations and honest status

- Audio is synthesised with the local **Piper** neural TTS model `en_US-ryan-medium` (single consistent voice across the library). `en_US-ryan-high` is supported by the same provider for higher fidelity at roughly 4× the CPU time.
- Loudness is normalised once per lecture with FFmpeg `loudnorm` (target −18 LUFS, true peak −1.5 dBTP). Per-segment loudness matching is delegated to the identical voice/model settings; a two-pass per-segment loudness study was not performed.
- Segment timestamps come from the exact WAV concatenation timeline. MP3 encoder delay/padding introduces sub-50 ms offsets relative to the encoded file; the player tolerates this by syncing with a 300 ms poll and conservative segment gaps.
- Narration-ready lectures (if any) play via the browser SpeechSynthesis API. Browser voices vary by OS and cannot be exported as files; playback and offline export require running `scripts/generate_audio.py`.
- Automated QA cannot judge prose quality or pronunciation nuance. The narration scripts are written to be intelligible without the screen and were reviewed structurally; a human listening pass is still recommended before public release.
- M4B audiobook export with chapter markers is not implemented. MP3 downloads, transcripts and JSON timestamps are provided instead.
- The optional OpenAI-compatible/Kokoro providers are implemented behind the provider interface but require external binaries/credentials; they were not exercised in this offline build.
