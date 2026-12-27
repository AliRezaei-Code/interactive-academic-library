#!/usr/bin/env python3
"""Modular TTS provider abstraction for the Theoria audiobook pipeline.

Providers
---------
- PiperProvider            local neural TTS (default; CPU or CUDA), produces WAV files
- OpenAICompatibleProvider optional remote endpoint (OpenAI /audio/speech compatible)
- KokoroProvider           optional local Kokoro TTS (if the `kokoro` CLI is installed)
- BrowserProvider          marker for browser SpeechSynthesis (playback fallback, no export)

Only Piper is required for the offline build. The others are optional and report
clear, actionable errors when their binaries, models or credentials are absent.
"""
from __future__ import annotations

import base64
import json
import os
import shutil
import subprocess
import tempfile
import urllib.request
from pathlib import Path
from typing import Any


class TTSUnavailable(RuntimeError):
    """Raised when a provider's runtime, model or credentials are not available."""


class TTSProvider:
    name = "base"

    def synthesize(self, text: str, voice: str, settings: dict[str, Any], out_wav: Path) -> None:
        raise NotImplementedError


class PiperProvider(TTSProvider):
    """Piper neural TTS through the `piper` CLI.

    Environment variables:
      PIPER_BIN       path to the piper executable (default: `piper` on PATH)
      PIPER_MODEL     path to the .onnx voice model (overrides voice name lookup)
      PIPER_VOICES_DIR directory containing `<voice>.onnx` files
    """

    name = "piper"

    DEFAULT_VOICE_DIRS = [
        Path(os.environ.get("PIPER_VOICES_DIR", "")).expanduser() if os.environ.get("PIPER_VOICES_DIR") else None,
        Path.home() / ".local/share/piper-voices",
        Path(".models/voices"),
        Path("/tmp/opencode/voices"),
    ]

    def __init__(self, voice: str, models_dir: str | None = None) -> None:
        self.voice = voice
        self.bin = os.environ.get("PIPER_BIN") or shutil.which("piper") or "/tmp/opencode/ttsvenv/bin/piper"
        self.model = self._locate_model(voice, models_dir)
        if not Path(self.bin).exists():
            raise TTSUnavailable(
                "Piper executable not found. Install it with `python3.10 -m venv .venv-tts && .venv-tts/bin/pip install piper-tts` "
                "and set PIPER_BIN, or run `pip install piper-tts`."
            )
        if not self.model.exists():
            raise TTSUnavailable(
                f"Piper voice model not found: {self.model}. Download a voice from "
                "https://huggingface.co/rhasspy/piper-voices (for example en_US/ryan/medium/en_US-ryan-medium.onnx and .onnx.json) "
                "and set PIPER_MODEL or PIPER_VOICES_DIR."
            )

    def _locate_model(self, voice: str, models_dir: str | None) -> Path:
        env_model = os.environ.get("PIPER_MODEL")
        if env_model and (not voice or voice == self._voice_from_env_model(env_model)):
            return Path(env_model).expanduser()
        dirs: list[Path] = []
        if models_dir:
            dirs.append(Path(models_dir).expanduser())
        if env_model:
            dirs.append(Path(env_model).expanduser().parent)
        dirs.extend([d for d in self.DEFAULT_VOICE_DIRS if d is not None])
        for d in dirs:
            candidate = d / f"{voice}.onnx"
            if candidate.exists():
                return candidate
        return (dirs[0] if dirs else Path(".")) / f"{voice}.onnx"

    @staticmethod
    def _voice_from_env_model(model: str) -> str:
        return Path(model).stem.replace(".onnx", "")

    def synthesize(self, text: str, voice: str, settings: dict[str, Any], out_wav: Path) -> None:
        cmd = [
            self.bin, "-m", str(self.model),
            "--length-scale", str(settings.get("lengthScale", 1.42)),
            "--noise-scale", str(settings.get("noiseScale", 0.55)),
            "--noise-w", str(settings.get("noiseW", 0.7)),
            "-f", str(out_wav),
        ]
        if os.environ.get("PIPER_USE_CUDA") == "1":
            cmd.append("--cuda")
        out_wav.parent.mkdir(parents=True, exist_ok=True)
        try:
            proc = subprocess.run(cmd, input=text.encode("utf-8"), capture_output=True, timeout=900)
        except FileNotFoundError as exc:
            raise TTSUnavailable(f"Could not execute Piper at {self.bin}: {exc}") from exc
        if proc.returncode != 0:
            raise RuntimeError(f"Piper failed ({proc.returncode}): {proc.stderr.decode('utf-8', 'replace')[-600:]}")
        if not out_wav.exists() or out_wav.stat().st_size < 1000:
            raise RuntimeError("Piper produced no usable audio output")


class OpenAICompatibleProvider(TTSProvider):
    """Optional remote TTS via an OpenAI-compatible `/audio/speech` endpoint.

    Environment variables:
      TTS_API_BASE   e.g. https://api.openai.com/v1  (default)
      TTS_API_KEY    required for remote use; never read on the client
      TTS_MODEL      e.g. tts-1 (default)
    """

    name = "openai-compatible"

    def __init__(self, voice: str) -> None:
        self.base = os.environ.get("TTS_API_BASE", "https://api.openai.com/v1").rstrip("/")
        self.key = os.environ.get("TTS_API_KEY", "")
        self.model = os.environ.get("TTS_MODEL", "tts-1")
        if not self.key:
            raise TTSUnavailable("TTS_API_KEY is not set. The remote provider is optional; use --provider piper for local generation.")

    def synthesize(self, text: str, voice: str, settings: dict[str, Any], out_wav: Path) -> None:
        payload = {"model": self.model, "voice": voice or os.environ.get("TTS_VOICE", "alloy"), "input": text, "response_format": "wav"}
        req = urllib.request.Request(
            f"{self.base}/audio/speech",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Authorization": f"Bearer {self.key}", "Content-Type": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=180) as resp:
            data = resp.read()
        out_wav.parent.mkdir(parents=True, exist_ok=True)
        if data[:4] == b"RIFF":
            out_wav.write_bytes(data)
        else:
            # Convert non-WAV responses (e.g. mp3) through ffmpeg.
            with tempfile.NamedTemporaryFile(suffix=".bin", delete=False) as tmp:
                tmp.write(data)
                tmp_path = tmp.name
            try:
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", tmp_path, "-ar", "22050", "-ac", "1", str(out_wav)], check=True)
            finally:
                Path(tmp_path).unlink(missing_ok=True)


class KokoroProvider(TTSProvider):
    """Optional local Kokoro provider. Requires the `kokoro` CLI or `kokoro-onnx` package."""

    name = "kokoro"

    def __init__(self, voice: str) -> None:
        self.bin = os.environ.get("KOKORO_BIN") or shutil.which("kokoro")
        self.model = os.environ.get("KOKORO_MODEL")
        if not self.bin or not self.model:
            raise TTSUnavailable(
                "Kokoro TTS is not installed/configured. Set KOKORO_BIN and KOKORO_MODEL (see TTS_PROVIDER_GUIDE.md) "
                "or use --provider piper."
            )

    def synthesize(self, text: str, voice: str, settings: dict[str, Any], out_wav: Path) -> None:
        cmd = [self.bin, "--model", self.model, "--voice", voice, "--output", str(out_wav)]
        proc = subprocess.run(cmd, input=text.encode("utf-8"), capture_output=True, timeout=900)
        if proc.returncode != 0:
            raise RuntimeError(f"Kokoro failed: {proc.stderr.decode('utf-8', 'replace')[-400:]}")


class BrowserProvider(TTSProvider):
    """Browser-native SpeechSynthesis cannot export audio files; used only by the client at playback."""

    name = "browser"

    def __init__(self, voice: str) -> None:
        raise TTSUnavailable(
            "The browser Speech Synthesis API can play narration live in the client but cannot export audio files. "
            "Use --provider piper (or another audio-generating backend) for downloadable lectures."
        )


def get_provider(name: str, voice: str, models_dir: str | None = None) -> TTSProvider:
    if name == "piper":
        return PiperProvider(voice, models_dir)
    if name in ("openai", "openai-compatible", "openai_compatible"):
        return OpenAICompatibleProvider(voice)
    if name == "kokoro":
        return KokoroProvider(voice)
    if name == "browser":
        return BrowserProvider(voice)
    raise TTSUnavailable(f"Unknown TTS provider '{name}'. Supported: piper, openai-compatible, kokoro, browser (playback only).")
