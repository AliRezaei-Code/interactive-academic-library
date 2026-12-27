import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ReadingMode } from '../engine/content/types';

export type ThemePreference = 'light' | 'dark' | 'system';

export interface ChapterProgress {
  scroll: number; // 0..1
  completed: boolean;
  lastReadAt: number;
  seconds?: number;
}

export interface Bookmark {
  id: string;
  kind: 'chapter' | 'audio';
  bookId: string;
  chapterId?: string;
  lectureId?: string;
  title: string;
  bookTitle: string;
  anchor?: string;
  time?: number;
  note?: string;
  createdAt: number;
}

export interface ExerciseRecord {
  attempts: number;
  solved: boolean;
  hintsUsed: number;
  lastAnswer?: string;
  updatedAt: number;
  bookId: string;
  chapterId: string;
  selfReported?: boolean;
}

interface LibraryState {
  theme: ThemePreference;
  readingMode: ReadingMode;
  sidebarLeftOpen: boolean;
  sidebarRightOpen: boolean;
  mobileNavOpen: boolean;
  mobileRailOpen: boolean;
  progress: Record<string, ChapterProgress>;
  lastRead: { bookId: string; chapterId: string; anchor?: string } | null;
  bookmarks: Bookmark[];
  notes: Record<string, string>;
  exercises: Record<string, ExerciseRecord>;
  setTheme: (theme: ThemePreference) => void;
  setReadingMode: (mode: ReadingMode) => void;
  toggleSidebarLeft: () => void;
  toggleSidebarRight: () => void;
  setMobileNavOpen: (open: boolean) => void;
  setMobileRailOpen: (open: boolean) => void;
  updateProgress: (key: string, scroll: number) => void;
  markVisited: (bookId: string, chapterId: string, anchor?: string) => void;
  toggleCompleted: (key: string) => void;
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt'> & { id?: string }) => string;
  removeBookmark: (id: string) => void;
  setNote: (key: string, note: string) => void;
  recordExercise: (id: string, patch: Partial<ExerciseRecord> & { bookId: string; chapterId: string }) => void;
  resetExercise: (id: string) => void;
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      readingMode: 'complete',
      sidebarLeftOpen: true,
      sidebarRightOpen: true,
      mobileNavOpen: false,
      mobileRailOpen: false,
      progress: {},
      lastRead: null,
      bookmarks: [],
      notes: {},
      exercises: {},
      setTheme: (theme) => set({ theme }),
      setReadingMode: (readingMode) => set({ readingMode }),
      toggleSidebarLeft: () => set((s) => ({ sidebarLeftOpen: !s.sidebarLeftOpen })),
      toggleSidebarRight: () => set((s) => ({ sidebarRightOpen: !s.sidebarRightOpen })),
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
      setMobileRailOpen: (mobileRailOpen) => set({ mobileRailOpen }),
      updateProgress: (key, scroll) => set((s) => {
        const prev = s.progress[key];
        return {
          progress: {
            ...s.progress,
            [key]: { scroll: Math.max(0, Math.min(1, scroll)), completed: prev?.completed ?? false, lastReadAt: Date.now(), seconds: prev?.seconds },
          },
        };
      }),
      markVisited: (bookId, chapterId, anchor) => set({ lastRead: { bookId, chapterId, anchor } }),
      toggleCompleted: (key) => set((s) => {
        const prev = s.progress[key] ?? { scroll: 0, completed: false, lastReadAt: Date.now() };
        return { progress: { ...s.progress, [key]: { ...prev, completed: !prev.completed, lastReadAt: Date.now() } } };
      }),
      addBookmark: (bookmark) => {
        const id = bookmark.id ?? `bm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
        set((s) => ({
          bookmarks: [{ ...bookmark, id, createdAt: Date.now() }, ...s.bookmarks].slice(0, 300),
        }));
        return id;
      },
      removeBookmark: (id) => set((s) => ({ bookmarks: s.bookmarks.filter((b) => b.id !== id) })),
      setNote: (key, note) => set((s) => ({ notes: { ...s.notes, [key]: note } })),
      recordExercise: (id, patch) => set((s) => {
        const prev = s.exercises[id] ?? { attempts: 0, solved: false, hintsUsed: 0, updatedAt: Date.now(), bookId: patch.bookId, chapterId: patch.chapterId };
        return {
          exercises: {
            ...s.exercises,
            [id]: { ...prev, ...patch, updatedAt: Date.now(), attempts: patch.attempts ?? prev.attempts, hintsUsed: patch.hintsUsed ?? prev.hintsUsed, solved: patch.solved ?? prev.solved },
          },
        };
      }),
      resetExercise: (id) => set((s) => {
        const copy = { ...s.exercises };
        delete copy[id];
        return { exercises: copy };
      }),
    }),
    {
      name: 'theoria-library-v1',
      partialize: (s) => ({
        theme: s.theme,
        readingMode: s.readingMode,
        sidebarLeftOpen: s.sidebarLeftOpen,
        sidebarRightOpen: s.sidebarRightOpen,
        progress: s.progress,
        lastRead: s.lastRead,
        bookmarks: s.bookmarks,
        notes: s.notes,
        exercises: s.exercises,
      }),
    },
  ),
);

export function chapterProgressKey(bookId: string, chapterId: string): string {
  return `${bookId}/${chapterId}`;
}
