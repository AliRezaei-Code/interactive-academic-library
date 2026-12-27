import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ListeningMode } from '../engine/audio/modes';

export interface AudioBookmark {
  id: string;
  bookId: string;
  chapterId: string;
  time: number;
  segmentId?: string;
  label: string;
  createdAt: number;
}

export interface AudioPosition {
  time: number;
  segmentId?: string;
  updatedAt: number;
}

interface AudioState {
  current: { bookId: string; chapterId: string } | null;
  queue: { bookId: string; chapterId: string }[];
  mode: ListeningMode;
  recallPause: number; // seconds
  segmentId: string | null;
  currentTime: number;
  duration: number;
  rate: number;
  volume: number;
  repeat: 'off' | 'one' | 'all';
  autoplayNext: boolean;
  transcriptOpen: boolean;
  autoFollowVisual: boolean;
  positions: Record<string, AudioPosition>;
  bookmarks: AudioBookmark[];
  sleepTimerMinutes: number | null;
  sleepTimerEndsAt: number | null;
  recent: { bookId: string; chapterId: string; at: number }[];
  setCurrent: (bookId: string, chapterId: string, opts?: { time?: number; segmentId?: string }) => void;
  clearCurrent: () => void;
  setQueue: (queue: { bookId: string; chapterId: string }[]) => void;
  enqueue: (bookId: string, chapterId: string) => void;
  dequeue: (index: number) => void;
  setMode: (mode: ListeningMode) => void;
  setRecallPause: (seconds: number) => void;
  setSegmentId: (segmentId: string | null) => void;
  setCurrentTime: (time: number, persist?: boolean) => void;
  setDuration: (duration: number) => void;
  setRate: (rate: number) => void;
  setVolume: (volume: number) => void;
  setRepeat: (repeat: AudioState['repeat']) => void;
  setAutoplayNext: (value: boolean) => void;
  setTranscriptOpen: (value: boolean) => void;
  setAutoFollowVisual: (value: boolean) => void;
  savePosition: (key: string, time: number, segmentId?: string) => void;
  addAudioBookmark: (bookmark: Omit<AudioBookmark, 'id' | 'createdAt'>) => string;
  removeAudioBookmark: (id: string) => void;
  startSleepTimer: (minutes: number | null) => void;
  clearSleepTimer: () => void;
  pushRecent: (bookId: string, chapterId: string) => void;
}

export const lectureKey = (bookId: string, chapterId: string) => `${bookId}/${chapterId}`;

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      current: null,
      queue: [],
      mode: 'complete',
      recallPause: 12,
      segmentId: null,
      currentTime: 0,
      duration: 0,
      rate: 1,
      volume: 0.9,
      repeat: 'off',
      autoplayNext: true,
      transcriptOpen: true,
      autoFollowVisual: true,
      positions: {},
      bookmarks: [],
      sleepTimerMinutes: null,
      sleepTimerEndsAt: null,
      recent: [],
      setCurrent: (bookId, chapterId, opts) => set((s) => {
        const key = lectureKey(bookId, chapterId);
        const saved = s.positions[key];
        return {
          current: { bookId, chapterId },
          currentTime: opts?.time ?? saved?.time ?? 0,
          segmentId: opts?.segmentId ?? saved?.segmentId ?? null,
          duration: 0,
          autoplayNext: s.autoplayNext,
          recent: [{ bookId, chapterId, at: Date.now() }, ...s.recent.filter((r) => !(r.bookId === bookId && r.chapterId === chapterId))].slice(0, 12),
        };
      }),
      clearCurrent: () => set({ current: null }),
      setQueue: (queue) => set({ queue }),
      enqueue: (bookId, chapterId) => set((s) => {
        const exists = s.queue.some((q) => q.bookId === bookId && q.chapterId === chapterId);
        return { queue: exists ? s.queue : [...s.queue, { bookId, chapterId }] };
      }),
      dequeue: (index) => set((s) => ({ queue: s.queue.filter((_, i) => i !== index) })),
      setMode: (mode) => set({ mode }),
      setRecallPause: (recallPause) => set({ recallPause: Math.max(2, Math.min(120, recallPause)) }),
      setSegmentId: (segmentId) => set({ segmentId }),
      setCurrentTime: (currentTime, persist) => set((s) => {
        const next: Partial<AudioState> = { currentTime };
        if (persist && s.current) {
          const key = lectureKey(s.current.bookId, s.current.chapterId);
          next.positions = { ...s.positions, [key]: { time: currentTime, segmentId: s.segmentId ?? undefined, updatedAt: Date.now() } };
        }
        return next;
      }),
      setDuration: (duration) => set({ duration }),
      setRate: (rate) => set({ rate: Math.max(0.5, Math.min(3, rate)) }),
      setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
      setRepeat: (repeat) => set({ repeat }),
      setAutoplayNext: (autoplayNext) => set({ autoplayNext }),
      setTranscriptOpen: (transcriptOpen) => set({ transcriptOpen }),
      setAutoFollowVisual: (autoFollowVisual) => set({ autoFollowVisual }),
      savePosition: (key, time, segmentId) => set((s) => ({
        positions: { ...s.positions, [key]: { time, segmentId, updatedAt: Date.now() } },
      })),
      addAudioBookmark: (bookmark) => {
        const id = `abm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        set((s) => ({ bookmarks: [{ ...bookmark, id, createdAt: Date.now() }, ...s.bookmarks].slice(0, 300) }));
        return id;
      },
      removeAudioBookmark: (id) => set((s) => ({ bookmarks: s.bookmarks.filter((b) => b.id !== id) })),
      startSleepTimer: (minutes) => set({
        sleepTimerMinutes: minutes,
        sleepTimerEndsAt: minutes && minutes > 0 ? Date.now() + minutes * 60_000 : null,
      }),
      clearSleepTimer: () => set({ sleepTimerMinutes: null, sleepTimerEndsAt: null }),
      pushRecent: (bookId, chapterId) => set((s) => ({
        recent: [{ bookId, chapterId, at: Date.now() }, ...s.recent.filter((r) => !(r.bookId === bookId && r.chapterId === chapterId))].slice(0, 12),
      })),
    }),
    {
      name: 'theoria-audio-v1',
      partialize: (s) => ({
        current: s.current,
        queue: s.queue,
        mode: s.mode,
        recallPause: s.recallPause,
        segmentId: s.segmentId,
        currentTime: s.currentTime,
        rate: s.rate,
        volume: s.volume,
        repeat: s.repeat,
        autoplayNext: s.autoplayNext,
        transcriptOpen: s.transcriptOpen,
        autoFollowVisual: s.autoFollowVisual,
        positions: s.positions,
        bookmarks: s.bookmarks,
        sleepTimerEndsAt: s.sleepTimerEndsAt,
        sleepTimerMinutes: s.sleepTimerMinutes,
        recent: s.recent,
      }),
    },
  ),
);
