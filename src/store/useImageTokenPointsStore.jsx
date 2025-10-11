// store/environmentStore.js
import { create } from "zustand";

export const useImageTokenPointsStore = create((set) => ({
  imgPath: null,
  points: [],
  token: null,
  setImgPath: (img) => set({ imgPath: img }),
  setToken: (token) => set({ token }),
  setPoints: (points) => set({ points }),
  reset: () => set({ imgPath: null, points: [] }),
}));
