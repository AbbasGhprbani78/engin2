import { create } from "zustand";

export const useZoomStore = create((set) => ({
  zoomIn: null,
  zoomOut: null,
  reset: null,

  setZoomActions: (actions) => set(actions),
}));
