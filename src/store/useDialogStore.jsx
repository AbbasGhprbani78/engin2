import { create } from "zustand";

export const useDialogStore = create((set) => ({
  open: false,
  content: 1,
  setContent: (value) => set({ content: value }),
  setOpen: (value) => set({ open: value }),
  toggle: () => set((state) => ({ open: !state.open })),
}));
