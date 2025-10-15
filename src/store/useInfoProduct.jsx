import { create } from "zustand";

export const useInfoProduct = create((set) => ({
  infoProduct: null,
  showMenuMobileTop: false,
  openMenu: false,
  setInfoProduct: (product) => set({ infoProduct: product }),
  setShowMenuMobileTop: (value) => set({ showMenuMobileTop: value }),
  setOpenMenu: (value) => set({ openMenu: value }),
}));
