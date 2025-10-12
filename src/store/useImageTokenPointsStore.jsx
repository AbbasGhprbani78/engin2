import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useImageTokenPointsStore = create(
  persist(
    (set) => ({
      imgPath: null,
      points: [],
      token: null,
      activeProductId: null,

      setImgPath: (img) => set({ imgPath: img }),
      setPoints: (points) => set({ points }),
      setToken: (token) => set({ token }),
      setActiveProductId: (id) => set({ activeProductId: id }),
      reset: () =>
        set({
          imgPath: null,
          points: [],
          token: null,
          activeProductId: null,
        }),
    }),
    {
      name: "image-token-points",
      getStorage: () => localStorage,
    }
  )
);
