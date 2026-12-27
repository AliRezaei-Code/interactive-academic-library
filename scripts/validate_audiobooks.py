#!/usr/bin/env python3
"""Validate the audiobook library and write manifests + a quality report.

Outputs:
  AUDIOBOOK_MANIFEST.json
  AUDIOBOOK_PROGRESS.json
  AUDIO_QUALITY_REPORT.md
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
BOOKS_DIR = ROOT / "src" / "content" / "books"
PUBLIC_AUDIO = ROOT / "public" / "audio"


def ffprobe_duration(path: Path) -> float:
    try:
        out = subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
            text=True, timeout=60,
        ).strip()
        return float(out)
    except Exception:
        return 0.0


def decode_check(path: Path) -> bool:
    try:
        p = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "null", "-"], capture_output=True, text=True, timeout=180)
        return p.returncode == 0 and "error" not in p.stderr.lower() and not p.stderr.strip()
    except Exception:
        return False


def volumedetect(path: Path) -> tuple[float | None, float | None]:
    try:
        p = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True, timeout=180)
        mean = re.search(r"mean_volume:\s*(-?[\d.]+)\s*dB", p.stderr)
        peak = re.search(r"max_volume:\s*(-?[\d.]+)\s*dB", p.stderr)
        return (float(mean.group(1)) if mean else None, float(peak.group(1)) if peak else None)
    except Exception:
        return (None, None)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--require-all-audio", action="store_true", help="Exit non-zero if any narration lecture lacks generated audio")
    args = ap.parse_args()

    lib_path = ROOT / "src" / "content" / "generated" / "library.json"
    library = json.loads(lib_path.read_text()) if lib_path.exists() else {"books": [], "modules": []}
    modules = library.get("modules", [])
    books = {b["id"]: b for b in library.get("books", [])}

    lectures: list[dict[str, Any]] = []
    errors: list[str] = []
    warnings: list[str] = []

    narration_files = sorted(BOOKS_DIR.glob("*/narration/*.json"))
    by_key = {}
    for p in narration_files:
        n = json.loads(p.read_text())
        by_key[(n["bookId"], n["lectureId"])] = (p, n)

    module_keys = {(m["bookId"], m.get("narrationId", m["id"])) for m in modules}
    for (book_id, lecture_id), (path, n) in by_key.items():
        if (book_id, lecture_id) not in module_keys:
            warnings.append(f"Narration {book_id}/{lecture_id} has no matching module in library.json (orphan narration).")

    total_audio_seconds = 0.0
    total_storage = 0
    audio_count = 0
    narration_count = 0

    for m in modules:
        book_id = m["bookId"]
        lecture_id = m.get("narrationId", m["id"])
        entry: dict[str, Any] = {
            "lectureId": lecture_id,
            "bookId": book_id,
            "bookTitle": books.get(book_id, {}).get("title", book_id),
            "chapterId": m["id"],
            "title": m["title"],
            "status": "not-started",
            "segments": 0,
            "words": 0,
            "estimatedMinutes": 0,
            "audio": None,
            "errors": [],
        }
        key = (book_id, lecture_id)
        if key not in by_key:
            entry["errors"].append("narration script missing")
            errors.append(f"{book_id}/{lecture_id}: narration script missing for implemented chapter")
            lectures.append(entry)
            continue
        path, n = by_key[key]
        narration_count += 1
        segs = n["segments"]
        words = sum(len(s["text"].split()) for s in segs)
        entry.update({"segments": len(segs), "words": words, "estimatedMinutes": round(words / 150, 1), "tracks": sorted({s["track"] for s in segs})})

        mp3 = PUBLIC_AUDIO / book_id / f"{lecture_id}.mp3"
        stamps_path = PUBLIC_AUDIO / book_id / f"{lecture_id}.json"
        if mp3.exists() and stamps_path.exists():
            stamps = json.loads(stamps_path.read_text())
            dur = ffprobe_duration(mp3) or stamps.get("duration", 0)
            ok_decode = decode_check(mp3)
            mean_vol, max_vol = volumedetect(mp3)
            ts_segs = stamps.get("segments", [])
            ts_ok = len(ts_segs) == len(segs) and [t["id"] for t in ts_segs] == [s["id"] for s in segs]
            monotonic = all(t["start"] >= 0 and t["end"] > t["start"] for t in ts_segs) and all(ts_segs[i]["start"] >= ts_segs[i - 1]["end"] - 0.02 for i in range(1, len(ts_segs)))
            within = bool(ts_segs) and ts_segs[-1]["end"] <= dur + 0.75
            gaps = [round(ts_segs[i]["start"] - ts_segs[i - 1]["end"], 3) for i in range(1, len(ts_segs))]
            silence_ok = all(g >= 0.35 for g in gaps) if gaps else True
            entry["audio"] = {
                "available": True,
                "file": str(mp3.relative_to(ROOT)),
                "bytes": mp3.stat().st_size,
                "duration": round(dur, 2),
                "provider": stamps.get("provider", "piper"),
                "voice": stamps.get("voice", n.get("voice", "")),
                "contentHash": stamps.get("contentHash", ""),
                "decodeOk": ok_decode,
                "meanVolumeDb": mean_vol,
                "maxVolumeDb": max_vol,
                "timestamps": {"segments": len(ts_segs), "idsMatch": ts_ok, "monotonic": monotonic, "withinDuration": within, "silenceOk": silence_ok, "minGap": min(gaps) if gaps else None, "maxGap": max(gaps) if gaps else None},
            }
            checks = [ok_decode, ts_ok, monotonic, within, silence_ok]
            for name, good in zip(["decode", "timestamp IDs", "monotonic timestamps", "timestamps within duration", "silence gaps"], checks):
                if not good:
                    errors.append(f"{book_id}/{lecture_id}: audio QA failed ({name})")
            if max_vol is not None and max_vol > -0.05:
                warnings.append(f"{book_id}/{lecture_id}: peak volume {max_vol} dB may clip")
            entry["status"] = "audio-generated" if all(checks) else "audio-qa-failed"
            audio_count += 1
            total_audio_seconds += dur
            total_storage += mp3.stat().st_size
        else:
            entry["status"] = "narration-ready"
            if m.get("narration"):
                # Browser speech synthesis fallback remains functional for narration-ready lectures.
                pass
        lectures.append(entry)

    total_words = sum(l["words"] for l in lectures)
    totals = {
        "implementedModules": len(modules),
        "lecturesWithNarration": narration_count,
        "lecturesWithGeneratedAudio": audio_count,
        "lecturesNarrationReadyOnly": sum(1 for l in lectures if l["status"] == "narration-ready"),
        "totalNarrationWords": total_words,
        "totalNarrationEstimatedMinutes": round(total_words / 150, 1),
        "totalAudioSeconds": round(total_audio_seconds, 2),
        "totalAudioMinutes": round(total_audio_seconds / 60, 2),
        "totalAudioHours": round(total_audio_seconds / 3600, 3),
        "totalAudioStorageBytes": total_storage,
        "totalAudioStorageMB": round(total_storage / (1024 * 1024), 2),
        "booksWithLectures": len({l["bookId"] for l in lectures if l["status"] != "not-started"}),
        "errors": len(errors),
        "warnings": len(warnings),
    }
    now = datetime.now(timezone.utc).isoformat()
    manifest = {
        "schemaVersion": 1,
        "generatedAt": now,
        "generatedBy": "scripts/validate_audiobooks.py",
        "policy": "A lecture is marked audio-generated only when an MP3 exists, decodes without errors, has timestamps matching every narration segment, and passes ordering/duration checks. Narration-ready means only the script exists and the client uses browser SpeechSynthesis.",
        "totals": totals,
        "lectures": lectures,
    }
    (ROOT / "AUDIOBOOK_MANIFEST.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")

    by_book: dict[str, list[dict[str, Any]]] = {}
    for l in lectures:
        by_book.setdefault(l["bookId"], []).append(l)
    progress = {
        "schemaVersion": 1,
        "generatedAt": now,
        "stages": {
            "not-started": "No narration script or audio.",
            "narration-ready": "Structured listening script validated; browser voice playback available; no generated MP3 yet.",
            "audio-generated": "MP3 generated from cached segments; timestamps verified; browser playback and download available.",
            "complete": "Audio generated and playback verified in a browser session (see AUDIO_QUALITY_REPORT.md).",
        },
        "totals": totals,
        "books": [
            {
                "bookId": bid,
                "title": books.get(bid, {}).get("title", bid),
                "lectures": [
                    {"lectureId": l["lectureId"], "title": l["title"], "status": l["status"], "duration": (l.get("audio") or {}).get("duration"), "words": l["words"]}
                    for l in ls
                ],
            }
            for bid, ls in by_book.items()
        ],
        "errors": errors,
        "warnings": warnings,
    }
    (ROOT / "AUDIOBOOK_PROGRESS.json").write_text(json.dumps(progress, indent=2, ensure_ascii=False) + "\n")

    # Quality report
    lines = [
        "# Audio Quality Report",
        "",
        f"Generated: {now} by `scripts/validate_audiobooks.py`",
        "",
        "## Summary",
        "",
        f"- Implemented chapters: **{len(modules)}**",
        f"- Lectures with narration scripts: **{narration_count}**",
        f"- Lectures with generated audio: **{audio_count}** ({totals['totalAudioMinutes']} min, {totals['totalAudioHours']} h, {totals['totalAudioStorageMB']} MB at 48 kbps mono MP3)",
        f"- Narration-ready (browser voice fallback): **{totals['lecturesNarrationReadyOnly']}**",
        f"- Narration words: **{total_words:,}** (estimated {totals['totalNarrationEstimatedMinutes']} min at 150 wpm)",
        f"- Validation errors: **{len(errors)}** · warnings: **{len(warnings)}**",
        "",
        "## Automated checks",
        "",
        "Every generated lecture is checked for: MP3 decode errors (`ffmpeg -f null`), segment timestamp count/IDs matching the narration, monotonic times, timestamps within the file duration, silence gaps between segments, and peak/mean volume. Every narration script is separately validated by `scripts/generate_narration.py` for schema, recall coverage, and absence of raw LaTeX in spoken text.",
        "",
        "| Lecture | Segments | Words | Est. min | Status | Audio duration | Provider / voice | Mean / peak dB | Decode | Timestamps |",
        "|---|---:|---:|---:|---|---:|---|---|---|---|",
    ]
    for l in lectures:
        a = l.get("audio") or {}
        ts = a.get("timestamps") or {}
        ts_txt = "n/a" if not a else ("OK" if ts.get("idsMatch") and ts.get("monotonic") and ts.get("withinDuration") else "FAIL")
        vol = "n/a" if a.get("meanVolumeDb") is None else f"{a.get('meanVolumeDb')} / {a.get('maxVolumeDb')}"
        lines.append(
            f"| {l['bookId']} · {l['title']} | {l['segments']} | {l['words']} | {l['estimatedMinutes']} | {l['status']} | "
            f"{(str(a.get('duration')) + ' s') if a else '—'} | {(str(a.get('provider')) + ' / ' + str(a.get('voice'))) if a else 'browser SpeechSynthesis'} | {vol} | {'OK' if a.get('decodeOk') else ('n/a' if not a else 'FAIL')} | {ts_txt} |"
        )
    lines += [
        "",
        "## Errors",
        "",
    ]
    lines += [f"- {e}" for e in errors] or ["- None."]
    lines += ["", "## Warnings", ""]
    lines += [f"- {w}" for w in warnings] or ["- None.", ""]
    lines += [
        "## Known limitations and honest status",
        "",
        "- Audio is synthesised with the local **Piper** neural TTS model `en_US-ryan-medium` (single consistent voice across the library). `en_US-ryan-high` is supported by the same provider for higher fidelity at roughly 4× the CPU time.",
        "- Loudness is normalised once per lecture with FFmpeg `loudnorm` (target −18 LUFS, true peak −1.5 dBTP). Per-segment loudness matching is delegated to the identical voice/model settings; a two-pass per-segment loudness study was not performed.",
        "- Segment timestamps come from the exact WAV concatenation timeline. MP3 encoder delay/padding introduces sub-50 ms offsets relative to the encoded file; the player tolerates this by syncing with a 300 ms poll and conservative segment gaps.",
        "- Narration-ready lectures (if any) play via the browser SpeechSynthesis API. Browser voices vary by OS and cannot be exported as files; playback and offline export require running `scripts/generate_audio.py`.",
        "- Automated QA cannot judge prose quality or pronunciation nuance. The narration scripts are written to be intelligible without the screen and were reviewed structurally; a human listening pass is still recommended before public release.",
        "- M4B audiobook export with chapter markers is not implemented. MP3 downloads, transcripts and JSON timestamps are provided instead.",
        "- The optional OpenAI-compatible/Kokoro providers are implemented behind the provider interface but require external binaries/credentials; they were not exercised in this offline build.",
        "",
    ]
    (ROOT / "AUDIO_QUALITY_REPORT.md").write_text("\n".join(lines))

    print(f"[audiobooks] {audio_count}/{len(modules)} generated audio, {narration_count} narration scripts, {totals['totalAudioMinutes']} min audio ({totals['totalAudioStorageMB']} MB), errors={len(errors)}, warnings={len(warnings)}")
    for e in errors[:20]:
        print("  ERROR:", e)
    for w in warnings[:10]:
        print("  WARN:", w)
    if errors:
        sys.exit(1)
    if args.require_all_audio and audio_count < len(modules):
        print(f"Not all implemented chapters have generated audio ({audio_count}/{len(modules)})", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()
