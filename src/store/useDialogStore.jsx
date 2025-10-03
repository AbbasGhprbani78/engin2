// store/useDialogStore.js
import { create } from "zustand";

export const useDialogStore = create((set) => ({
  open: false,
  setOpen: (value) => set({ open: value }),
  toggle: () => set((state) => ({ open: !state.open })),
}));
