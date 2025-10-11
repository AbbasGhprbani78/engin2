import { create } from "zustand";

export const useCompareStore = create((set) => ({
  compareMode: false,
  toggleCompareMode: () =>
    set((state) => ({ compareMode: !state.compareMode })),
  setCompareMode: (value) => set({ compareMode: value }),
}));
