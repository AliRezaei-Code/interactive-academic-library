#!/usr/bin/env python3
"""Generate cached, resumable lecture audio from structured narration scripts.

Pipeline per lecture:
  1. Read src/content/books/<book>/narration/<lecture>.json
  2. Hash every segment by (provider, voice, settings, text)
  3. Synthesize changed segments to .audio-cache/<hash>.wav (reusing cache otherwise)
  4. Concatenate segments with short silences; record precise segment timestamps
  5. Encode a mono MP3 (48 kbps, loudness-normalised) to public/audio/<book>/<lecture>.mp3
  6. Write public/audio/<book>/<lecture>.json with timestamps + content hash
  7. Skip lectures whose combined content hash is unchanged (unless --force)

Examples:
  python3 scripts/generate_audio.py --all
  python3 scripts/generate_audio.py --lecture landau-mechanics/least-action
  python3 scripts/generate_audio.py --book feynman-computation --force --provider piper
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import wave
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tts_providers import TTSUnavailable, get_provider  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
BOOKS_DIR = ROOT / "src" / "content" / "books"
PUBLIC_AUDIO = ROOT / "public" / "audio"
CACHE_DIR = ROOT / ".audio-cache"
DEFAULT_VOICE = "en_US-ryan-medium"
GAP_SECONDS = 0.55


def sha(obj: Any, length: int = 24) -> str:
    return hashlib.sha256(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()[:length]


def ffprobe_duration(path: Path) -> float:
    try:
        out = subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
            text=True,
        ).strip()
        return float(out)
    except Exception:
        return 0.0


def wav_info(path: Path) -> tuple[int, int, int, float]:
    """Return (channels, sample_width, frame_rate, duration_seconds)."""
    with wave.open(str(path), "rb") as w:
        ch, sw, fr, nf = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
        return ch, sw, fr, nf / float(fr)


def silence_frames(fr: int, seconds: float) -> bytes:
    return b"\x00" * (int(round(fr * seconds)) * 2)  # 16-bit mono silence


def concat_segments(wav_paths: list[Path], out_path: Path, gap: float) -> tuple[list[tuple[float, float]], float]:
    times: list[tuple[float, float]] = []
    cursor = 0.0
    if not wav_paths:
        raise RuntimeError("No audio segments to concatenate")
    first_params = None
    with wave.open(str(out_path), "wb") as out:
        for idx, wp in enumerate(wav_paths):
            with wave.open(str(wp), "rb") as w:
                params = (w.getnchannels(), w.getsampwidth(), w.getframerate())
                if first_params is None:
                    first_params = params
                    out.setnchannels(params[0]); out.setsampwidth(params[1]); out.setframerate(params[2])
                if params != first_params:
                    raise RuntimeError(f"Sample format mismatch in {wp}: {params} vs {first_params}")
                frames = w.readframes(w.getnframes())
                duration = w.getnframes() / float(w.getframerate())
            start = cursor
            out.writeframes(frames)
            end = start + duration
            times.append((round(start, 3), round(end, 3)))
            cursor = end
            # short pause after each segment (also keeps natural pacing between chapters/sections)
            if idx < len(wav_paths) - 1:
                out.writeframes(silence_frames(first_params[2], gap))
                cursor += gap
        # trailing breath so the last word is not clipped
        out.writeframes(silence_frames(first_params[2], gap))
        cursor += gap
    return times, cursor


def encode_mp3(wav_path: Path, mp3_path: Path) -> None:
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg is required to encode MP3 files")
    # Single-pass EBU R128 loudness normalisation + 48 kbps mono MP3.
    cmd = [
        ffmpeg, "-y", "-v", "error", "-i", str(wav_path),
        "-af", "loudnorm=I=-18:TP=-1.5:LRA=11",
        "-codec:a", "libmp3lame", "-b:a", "48k", "-ac", "1", "-ar", "22050",
        str(mp3_path),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=900)
    if proc.returncode != 0:
        # Fall back to plain encode if this ffmpeg lacks loudnorm.
        cmd_fallback = [ffmpeg, "-y", "-v", "error", "-i", str(wav_path), "-codec:a", "libmp3lame", "-b:a", "48k", "-ac", "1", "-ar", "22050", str(mp3_path)]
        subprocess.run(cmd_fallback, check=True, timeout=900)


def iter_narrations() -> list[tuple[str, str, Path]]:
    out = []
    for book_dir in sorted(BOOKS_DIR.iterdir()):
        ndir = book_dir / "narration"
        if ndir.is_dir():
            for p in sorted(ndir.glob("*.json")):
                out.append((book_dir.name, p.stem, p))
    return out


def main() -> None:
    ap = argparse.ArgumentParser(description="Generate lecture audio from narration scripts.")
    ap.add_argument("--all", action="store_true", help="Generate every narration lecture")
    ap.add_argument("--book", action="append", default=[], help="Limit to book id (repeatable)")
    ap.add_argument("--lecture", action="append", default=[], help="Limit to bookId/lectureId (repeatable)")
    ap.add_argument("--provider", default="piper", choices=["piper", "kokoro", "openai-compatible", "openai", "browser"])
    ap.add_argument("--voice", default=os.environ.get("THEORIA_VOICE", DEFAULT_VOICE), help="Voice name for the provider")
    ap.add_argument("--models-dir", default=None, help="Directory containing Piper voice .onnx files")
    ap.add_argument("--length-scale", type=float, default=None, help="Override narration voiceSettings.lengthScale")
    ap.add_argument("--force", action="store_true", help="Regenerate even if content hash and files are unchanged")
    ap.add_argument("--dry-run", action="store_true", help="List lectures and estimated work without synthesizing")
    args = ap.parse_args()

    targets = iter_narrations()
    if args.book:
        targets = [t for t in targets if t[0] in set(args.book)]
    if args.lecture:
        wanted = {x.replace(":", "/") for x in args.lecture}
        targets = [t for t in targets if f"{t[0]}/{t[1]}" in wanted or t[1] in wanted]
    if not (args.all or args.book or args.lecture):
        print("Specify --all, --book <id> or --lecture <bookId>/<lectureId>.")
        sys.exit(2)
    if not targets:
        print("No narration lectures matched.")
        sys.exit(1)

    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    public_mp3_dir = PUBLIC_AUDIO

    started = time.time()
    total_new_segments = 0
    total_cached_segments = 0
    generated_lectures = 0

    for book_id, lecture_id, narration_path in targets:
        narration = json.loads(narration_path.read_text())
        segments = narration["segments"]
        voice = args.voice
        settings = dict(narration.get("voiceSettings", {}))
        if args.length_scale is not None:
            settings["lengthScale"] = args.length_scale
        voice_for_hash = f"{args.provider}:{voice}"
        seg_hashes = [sha({"provider": args.provider, "voice": voice_for_hash, "settings": settings, "text": s["text"]}) for s in segments]
        content_hash = sha({"lectureId": lecture_id, "segments": seg_hashes, "gap": GAP_SECONDS})
        out_mp3 = public_mp3_dir / book_id / f"{lecture_id}.mp3"
        out_json = public_mp3_dir / book_id / f"{lecture_id}.json"

        if not args.force and out_mp3.exists() and out_json.exists():
            try:
                old = json.loads(out_json.read_text())
                if old.get("contentHash") == content_hash and old.get("provider") == args.provider:
                    print(f"[skip] {book_id}/{lecture_id} unchanged ({old.get('duration', 0):.1f}s)")
                    continue
            except Exception:
                pass

        est_words = sum(len(s["text"].split()) for s in segments)
        if args.dry_run:
            missing = sum(1 for h in seg_hashes if not (CACHE_DIR / f"{h}.wav").exists())
            print(f"[dry]  {book_id}/{lecture_id}: {len(segments)} segments, {est_words} words, {missing} new segment(s) to synthesize")
            continue

        provider = get_provider(args.provider, voice, args.models_dir)

        print(f"[gen ] {book_id}/{lecture_id}: {len(segments)} segments, {est_words} words, voice={voice}", flush=True)
        wav_paths: list[Path] = []
        seg_meta: list[dict[str, Any]] = []
        for idx, (seg, h) in enumerate(zip(segments, seg_hashes), 1):
            wav_path = CACHE_DIR / f"{h}.wav"
            if wav_path.exists() and wav_path.stat().st_size > 1000 and not args.force:
                total_cached_segments += 1
                print(f"    [{idx}/{len(segments)}] cached  {seg['id']} ({seg['track']})", flush=True)
            else:
                t0 = time.time()
                tmp = wav_path.with_suffix(".tmp.wav")
                provider.synthesize(seg["text"], voice, settings, tmp)
                tmp.replace(wav_path)
                total_new_segments += 1
                print(f"    [{idx}/{len(segments)}] synth   {seg['id']} ({seg['track']}) in {time.time() - t0:.1f}s", flush=True)
            try:
                _, _, _, dur = wav_info(wav_path)
            except Exception as exc:
                raise RuntimeError(f"Invalid WAV for segment {seg['id']}: {exc}") from exc
            wav_paths.append(wav_path)
            seg_meta.append({"id": seg["id"], "duration_wav": dur, "hash": h})

        combined_wav = CACHE_DIR / f"lecture-{content_hash}.wav"
        times, wav_duration = concat_segments(wav_paths, combined_wav, GAP_SECONDS)
        encode_mp3(combined_wav, out_mp3)
        mp3_duration = ffprobe_duration(out_mp3) or wav_duration
        out_json.parent.mkdir(parents=True, exist_ok=True)
        payload = {
            "lectureId": lecture_id,
            "bookId": book_id,
            "chapterId": narration.get("chapterId", lecture_id),
            "provider": args.provider,
            "voice": voice,
            "duration": round(mp3_duration, 3),
            "wavDuration": round(wav_duration, 3),
            "gapSeconds": GAP_SECONDS,
            "contentHash": content_hash,
            "generatedAt": datetime.now(timezone.utc).isoformat(),
            "segments": [
                {"id": m["id"], "start": st, "end": en, "duration": round(en - st, 3), "hash": m["hash"]}
                for m, (st, en) in zip(seg_meta, times)
            ],
        }
        out_json.write_text(json.dumps(payload, indent=2) + "\n")
        generated_lectures += 1
        size_mb = out_mp3.stat().st_size / (1024 * 1024)
        print(f"[done] {book_id}/{lecture_id}: {mp3_duration:.1f}s ({mp3_duration/60:.1f} min), {size_mb:.2f} MB -> {out_mp3.relative_to(ROOT)}", flush=True)

    if not args.dry_run:
        print(
            f"[generate_audio] lectures generated: {generated_lectures}; segments synthesized: {total_new_segments}; cached segments reused: {total_cached_segments}; elapsed: {time.time() - started:.1f}s"
        )


if __name__ == "__main__":
    try:
        main()
    except TTSUnavailable as exc:
        print(f"TTS provider unavailable: {exc}", file=sys.stderr)
        sys.exit(3)
