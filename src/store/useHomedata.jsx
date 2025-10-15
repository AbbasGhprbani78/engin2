// store/environmentStore.js
import { create } from "zustand";

export const useHomedata = create((set) => ({
  dataHome: {},
  loading: false,
  setLoading: (value) => set({ loading: value }),
  setDataHome: (data) => set({ dataHome: data }),
}));
