import { create } from "zustand";

export const useInfoProduct = create((set) => ({
  infoProduct: null,
  setInfoProduct: (product) => set({ infoProduct: product }),
}));
