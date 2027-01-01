# TTS Provider Guide

## Provider abstraction

`scripts/tts_providers.py` defines a small interface used by `scripts/generate_audio.py`:

```python
class TTSProvider:
    name: str
    def synthesize(self, text: str, voice: str, settings: dict, out_wav: Path) -> None: ...
```

| Provider | Status | Requirements | Notes |
|---|---|---|---|
| `piper` (**default**) | Implemented and exercised for the 14 generated-audio lectures; 106 further scripts are narration-ready (browser voice) and have not been synthesized | `piper` CLI from `piper-tts`, a voice `.onnx` + `.onnx.json` | Offline, CPU or CUDA, deterministic WAV output; medium model is fast on CPU, high model ~4× slower |
| `openai-compatible` | Implemented, optional, not exercised offline | `TTS_API_KEY`, optional `TTS_API_BASE`, `TTS_MODEL` | POSTs to `/audio/speech` with `response_format: wav`; supports any OpenAI-compatible endpoint |
| `kokoro` | Interface + CLI adapter implemented; optional, not installed | `KOKORO_BIN`, `KOKORO_MODEL`, voice | Raises an actionable `TTSUnavailable` when absent; does not fall back silently |
| `browser` | Client playback fallback only | Web Speech API in browser | Cannot export files or give reliable timestamps; never used for batch export |

The browser client also has an independent SpeechSynthesis fallback (in `AudioPlayerContext`) for any lecture without a generated MP3. This is distinct from the Python provider named `browser`.

## Local Piper setup

```bash
# 1. Python environment with piper-tts
python3.10 -m venv .venv-tts
.venv-tts/bin/pip install piper-tts

# 2. Download a voice (medium recommended for CPU builds; high for best fidelity)
mkdir -p .models/voices
for f in en_US-ryan-medium.onnx en_US-ryan-medium.onnx.json; do
  curl -L -o ".models/voices/$f" \
    "https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ryan/medium/$f"
done

# 3. Point the pipeline at the tools (add to shell or .env for scripts)
export PIPER_BIN="$PWD/.venv-tts/bin/piper"
export PIPER_VOICES_DIR="$PWD/.models/voices"
# Optional: use a specific model file regardless of voice name
# export PIPER_MODEL="$PWD/.models/voices/en_US-ryan-medium.onnx"

# 4. Verify only (no synthesis)
python3 scripts/generate_audio.py --all --dry-run

# 5. Generate one lecture, then everything
python3 scripts/generate_audio.py --lecture landau-mechanics/least-action
python3 scripts/generate_audio.py --all
python3 scripts/validate_audiobooks.py
```

Environment variables:

| Variable | Purpose | Default |
|---|---|---|
| `PIPER_BIN` | Piper executable | `piper` on PATH or `/tmp/opencode/ttsvenv/bin/piper` if present |
| `PIPER_VOICES_DIR` | Directory holding `<voice>.onnx` | `.models/voices`, `~/.local/share/piper-voices`, `/tmp/opencode/voices` |
| `PIPER_MODEL` | Direct model path | value of `voice` from narration JSON / `--voice` |
| `PIPER_USE_CUDA=1` | Add `--cuda` | CPU |
| `THEORIA_VOICE` | Default voice override | `en_US-ryan-medium` |
| `FFMPEG` | ffmpeg binary (searched on PATH) | `ffmpeg` |

Hardware & scheduling (per the brief): inspect available CPU/GPU before batch generation; keep generation CPU-friendly by default; do not disturb other research workloads. Piper medium uses several CPU threads efficiently; set `--provider piper` per lecture to generate incrementally. Generation is resumable: cached WAVs live in `.audio-cache/<contentHash>.wav`; finished lectures are skipped if the narration hash is unchanged.

## Voice settings

`narration JSON → voiceSettings`:
- `lengthScale` (1.42 default): speaking pace. 1.0 is fast (~240 wpm for this model); 1.42 gives ~145 wpm, calm lecture pace.
- `noiseScale` (0.55) and `noiseW` (0.7): expressiveness and phoneme duration variation. Lower values are flatter/more robotic.

Changing voice/model/settings or segment text changes content hashes, so only affected segments regenerate. MP3 encoding applies `loudnorm=I=-18:TP=-1.5:LRA=11` once per lecture, mono 48 kbps 22.05 kHz.

## Optional providers

### OpenAI-compatible speech endpoint
```bash
export TTS_API_BASE="https://api.openai.com/v1"   # or a compatible local/remote endpoint
export TTS_API_KEY="..."                          # server-side only
export TTS_MODEL="tts-1"
python3 scripts/generate_audio.py --all --provider openai-compatible --voice alloy
```
Non-WAV responses are converted with ffmpeg. Keys are read only by the Python script; never put them in Vite client variables.

### Kokoro (optional local model)
The adapter expects `KOKORO_BIN` and `KOKORO_MODEL` and invokes the CLI with `--model`, `--voice`, `--output`. A typical installation is `pip install kokoro-onnx` or a local wrapper script exposing `kokoro`; see the upstream project for voice files. If unavailable, the script exits with a clear message instead of producing silence. Kokoro was not installed in the authoring environment, so it is untested here and documented as such.

### Browser Speech Synthesis (live fallback, no export)
When a narration script has no generated MP3, the client speaks each queue segment with `window.speechSynthesis`, honouring rate/volume, mode filtering, recall pauses, repeat and auto-advance. Voices depend on OS/browser; it cannot export MP3 or provide reliable word timestamps. On Linux, install `speech-dispatcher`/`espeak-ng` voices for the browser to have voices available.

## Pipeline files

- `scripts/tts_providers.py` — provider interface and implementations.
- `scripts/generate_audio.py` — caching, concatenation, MP3 encoding, timestamp JSON, resumability.
- `scripts/generate_narration.py` — narration validation and script export.
- `scripts/validate_audiobooks.py` — QA, manifests, quality report.

## Licensing & ethics

Piper voices and models carry their own licences (check the model card on Hugging Face before redistribution). Generated narration and scripts are original educational content of this repository. Do not clone a specific real person's voice without consent; the default `en_US-ryan-medium` voice is a synthetic stock voice.
