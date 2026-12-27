import { create } from 'zustand';

interface UiState {
  searchOpen: boolean;
  tutorOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  setTutorOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  searchOpen: false,
  tutorOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  setTutorOpen: (tutorOpen) => set({ tutorOpen }),
}));
