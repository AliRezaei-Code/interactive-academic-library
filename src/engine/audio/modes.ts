import type { NarrationSegment } from '../content/types';

export type ListeningMode = 'complete' | 'intuition' | 'rigor' | 'research' | 'revision' | 'recall';

export interface ListeningModeInfo {
  id: ListeningMode;
  label: string;
  short: string;
  description: string;
  tracks: NarrationSegment['track'][];
}

export const LISTENING_MODES: ListeningModeInfo[] = [
  { id: 'complete', label: 'Complete lecture', short: 'Complete', description: 'Every segment: motivation, intuition, formal derivation, examples, misconceptions, research, recall and synthesis.', tracks: [] },
  { id: 'intuition', label: 'Intuition first', short: 'Intuition', description: 'Opening, conceptual intuition, worked examples and synthesis — ideal for a first pass.', tracks: ['opening', 'intuition', 'example', 'synthesis'] },
  { id: 'rigor', label: 'Mathematical rigour', short: 'Rigor', description: 'Formal definitions, derivations, worked examples, misconceptions and synthesis.', tracks: ['opening', 'rigor', 'example', 'misconception', 'synthesis'] },
  { id: 'research', label: 'AI & research applications', short: 'Research', description: 'The opening, research connections and synthesis.', tracks: ['opening', 'research', 'synthesis'] },
  { id: 'revision', label: 'Revision', short: 'Revision', description: 'Compact synthesis and revision takeaways for material you have already studied.', tracks: ['revision', 'synthesis'] },
  { id: 'recall', label: 'Active recall', short: 'Recall', description: 'Questions with a thinking pause followed by model answers.', tracks: ['recall'] },
];

export function segmentsForMode(segments: NarrationSegment[], mode: ListeningMode): NarrationSegment[] {
  if (mode === 'complete') return [...segments];
  const info = LISTENING_MODES.find((m) => m.id === mode)!;
  return segments.filter((s) => info.tracks.includes(s.track));
}

export function modeLabel(mode: ListeningMode): string {
  return LISTENING_MODES.find((m) => m.id === mode)?.label ?? 'Complete lecture';
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return `${m}:${String(sec).padStart(2, '0')}`;
}

export function formatDurationWords(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '—';
  const mins = Math.round(seconds / 60);
  if (mins < 1) return '<1 min';
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}
