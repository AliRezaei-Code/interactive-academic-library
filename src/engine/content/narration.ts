import type { ModuleRecord, NarrationLecture, NarrationSegment } from './types';

const narrationModules = import.meta.glob('/src/content/books/*/narration/*.json', { eager: true, import: 'default' }) as Record<string, NarrationLecture>;

export function getNarration(bookId: string, chapterId: string, mod?: ModuleRecord): NarrationLecture | undefined {
  const id = mod?.narrationId ?? chapterId;
  return narrationModules[`/src/content/books/${bookId}/narration/${id}.json`] ?? narrationModules[`/src/content/books/${bookId}/narration/${chapterId}.json`];
}

const WORDS_PER_MINUTE = 148;

export function estimateSegmentDuration(seg: NarrationSegment): number {
  const words = seg.text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, (words / WORDS_PER_MINUTE) * 60);
}

export function estimateLectureDuration(segments: NarrationSegment[]): number {
  return segments.reduce((s, seg) => s + estimateSegmentDuration(seg), 0);
}

/** Segment lookup by timestamp for generated audio; returns index in full segments array or -1. */
export function segmentAtTime(lecture: NarrationLecture, timestamps: { id: string; start: number; end: number }[] | undefined, time: number): number {
  if (!timestamps) return -1;
  for (let i = 0; i < timestamps.length; i += 1) {
    if (time >= timestamps[i].start && time < timestamps[i].end) {
      const idx = lecture.segments.findIndex((s) => s.id === timestamps[i].id);
      return idx;
    }
  }
  return -1;
}
