// store/environmentStore.js
import { create } from "zustand";

export const useHomedata = create((set) => ({
  dataHome: {},
  setDataHome: (data) => set({ dataHome: data }),
}));
