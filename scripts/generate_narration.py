#!/usr/bin/env python3
"""Validate structured narration scripts and export them as readable lecture scripts.

Usage:
  python3 scripts/generate_narration.py --validate
  python3 scripts/generate_narration.py --export
  python3 scripts/generate_narration.py --validate --export
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
BOOKS_DIR = ROOT / "src" / "content" / "books"
OUT_DIR = ROOT / "docs" / "narration-scripts"

ALLOWED_TRACKS = {"opening", "intuition", "rigor", "example", "misconception", "research", "recall", "synthesis", "revision"}
REQUIRED_SEG_FIELDS = ["id", "title", "track", "text"]
RAW_LATEX_PATTERNS = [
    (re.compile(r"\$"), "contains a dollar math delimiter"),
    (re.compile(r"\\[a-zA-Z]{2,}"), "contains a LaTeX command (e.g. \\frac)"),
    (re.compile(r"[\^_]\{"), "contains raw superscript/subscript braces"),
    (re.compile(r"\\frac|\\int|\\sum|\\sqrt|\\partial|\\hbar|\\nabla"), "contains raw mathematical notation"),
]
# Spoken word expansions we explicitly expect (for quality reporting only).
SPOKEN_MATH_HINTS = ["h-bar", "hbar", "squared", "derivative", "integral", "probability", "amplitude"]


def iter_files() -> list[Path]:
    return sorted(BOOKS_DIR.glob("*/narration/*.json"))


def validate_file(path: Path) -> tuple[list[str], dict[str, Any]]:
    errors: list[str] = []
    data = json.loads(path.read_text())
    for key in ["lectureId", "bookId", "chapterId", "title", "segments"]:
        if key not in data:
            errors.append(f"missing top-level field '{key}'")
    segs = data.get("segments", [])
    if not isinstance(segs, list) or not segs:
        errors.append("segments must be a non-empty list")
        return errors, data
    seen: set[str] = set()
    tracks: dict[str, int] = {}
    words = 0
    for i, s in enumerate(segs, 1):
        loc = f"segment {i} ({s.get('id', '?')})"
        for key in REQUIRED_SEG_FIELDS:
            if key not in s or (isinstance(s[key], str) and not s[key].strip()):
                errors.append(f"{loc}: missing/empty '{key}'")
        sid = s.get("id", "")
        if sid in seen:
            errors.append(f"{loc}: duplicate segment id")
        seen.add(sid)
        tr = s.get("track")
        if tr not in ALLOWED_TRACKS:
            errors.append(f"{loc}: invalid track '{tr}'")
        else:
            tracks[tr] = tracks.get(tr, 0) + 1
        text = s.get("text", "")
        words += len(text.split())
        for pat, msg in RAW_LATEX_PATTERNS:
            if pat.search(text):
                errors.append(f"{loc}: spoken text {msg}; narration must translate notation into words")
        if tr == "recall" and "recall" in s:
            rec = s["recall"]
            if not isinstance(rec, dict) or not rec.get("question") or not rec.get("answer"):
                errors.append(f"{loc}: recall question segment must have both question and answer")
        if s.get("equation") and not isinstance(s["equation"], str):
            errors.append(f"{loc}: equation must be a LaTeX string")
        if s.get("controls") and not isinstance(s["controls"], dict):
            errors.append(f"{loc}: controls must be an object")
    est_min = words / 150.0
    info = {
        "lectureId": data.get("lectureId", path.stem),
        "bookId": data.get("bookId", path.parent.parent.name),
        "title": data.get("title", ""),
        "segments": len(segs),
        "words": words,
        "estimatedMinutes": round(est_min, 1),
        "tracks": tracks,
        "hasRecall": any(s.get("track") == "recall" for s in segs),
        "hasEquation": any(bool(s.get("equation")) for s in segs),
        "hasWidgetLink": any(bool(s.get("widget")) for s in segs),
        "hasControls": any(bool(s.get("controls")) for s in segs),
    }
    if words < 400:
        errors.append(f"lecture is very short for a full chapter ({words} words); depth requirement not met")
    if info["segments"] < 5:
        errors.append("fewer than 5 segments; lecture structure is incomplete")
    if not info["hasRecall"]:
        errors.append("no active-recall segments (track='recall')")
    return errors, info


def export_markdown(path: Path, data: dict[str, Any]) -> Path:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    book_id = data["bookId"]
    lecture_id = data["lectureId"]
    out = OUT_DIR / f"{book_id}--{lecture_id}.md"
    segs = data["segments"]
    total_words = sum(len(s["text"].split()) for s in segs)
    lines = [
        f"# {data['title']}",
        "",
        f"**Book:** `{book_id}`  ",
        f"**Lecture:** `{lecture_id}`  ",
        f"**Chapter:** `{data.get('chapterId', lecture_id)}`  ",
        f"**Voice:** `{data.get('voice', 'en_US-ryan-medium')}`  ",
        f"**Segments:** {len(segs)} · **Words:** {total_words} · **Estimated narration time:** {round(total_words / 150)} min at 150 wpm",
        "",
        f"> {data.get('description', '')}",
        "",
        "This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.",
        "",
        "---",
        "",
    ]
    acc = 0.0
    for s in segs:
        w = len(s["text"].split())
        dur = max(3.0, w / 150.0 * 60)
        mm, ss = divmod(int(acc), 60)
        lines.append(f"## [{mm:02d}:{ss:02d}] {s['title']}  ")
        lines.append(f"`{s['track']}` · {w} words · est. {int(round(dur))} s")
        if s.get("concepts"):
            lines.append(f"*Concepts:* {', '.join(s['concepts'])}")
        if s.get("equation"):
            lines.append(f"*Visual equation:* `{s['equation']}`")
        if s.get("widget"):
            lines.append(f"*Interactive visual:* `{s['widget']}`")
        lines.append("")
        if s.get("track") == "recall" and s.get("recall"):
            lines.append(f"**Question:** {s['recall']['question']}")
            lines.append("")
            lines.append(f"*Model answer (revealed after the thinking pause):* {s['recall']['answer']}")
        else:
            lines.append(s["text"])
        if s.get("controls"):
            lines.append("")
            for k, v in s["controls"].items():
                label = {"why": "Why does this work?", "proof": "Proof", "example": "Example", "notation": "Notation", "ai": "AI / research connection", "prerequisites": "Prerequisites"}.get(k, k)
                lines.append(f"- **{label}:** {v}")
        lines.append("")
        acc += dur
    out.write_text("\n".join(lines).rstrip() + "\n")
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--validate", action="store_true")
    ap.add_argument("--export", action="store_true")
    args = ap.parse_args()
    if not args.validate and not args.export:
        args.validate = args.export = True

    files = iter_files()
    if not files:
        print("No narration files found", file=sys.stderr)
        sys.exit(1)
    total_errors = 0
    total_words = 0
    total_segments = 0
    for path in files:
        errors, info = validate_file(path)
        total_errors += len(errors)
        total_words += info["words"]
        total_segments += info["segments"]
        if args.validate:
            status = "OK" if not errors else "FAIL"
            print(f"[{status}] {info['bookId']}/{info['lectureId']}: {info['segments']} segments, {info['words']} words, ~{info['estimatedMinutes']} min, tracks={info['tracks']}")
            for e in errors:
                print(f"    - {e}")
        if args.export:
            data = json.loads(path.read_text())
            out = export_markdown(path, data)
            if not args.validate:
                print(f"[export] {out.relative_to(ROOT)}")
    print(f"[narration] {len(files)} lectures, {total_segments} segments, {total_words} words (~{round(total_words/150)} min at 150 wpm), {total_errors} validation error(s)")
    if total_errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
