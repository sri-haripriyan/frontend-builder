import { create } from "zustand";
import { CanvasViewport } from "@/types/builder";

interface CanvasState {
  viewport: CanvasViewport;
  previewMode: boolean;
  selectedPageId: string;
  zoomIn: () => void;
  zoomOut: () => void;
  zoomReset: () => void;
  setViewportDevice: (device: "desktop" | "tablet" | "mobile") => void;
  setViewportScale: (scale: number) => void;
  setPreviewMode: (previewMode: boolean) => void;
  setSelectedPageId: (pageId: string) => void;
}

const deviceDimensions = {
  desktop: { width: 1280, height: 800 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 375, height: 812 },
};

export const useCanvasStore = create<CanvasState>((set, get) => ({
  viewport: {
    device: "desktop",
    width: 1280,
    height: 800,
    scale: 100,
  },
  previewMode: false,
  selectedPageId: "",

  setViewportDevice: (device) => set((state) => ({
    viewport: {
      ...state.viewport,
      device,
      width: deviceDimensions[device].width,
      height: deviceDimensions[device].height,
    }
  })),

  setViewportScale: (scale) => set((state) => ({
    viewport: {
      ...state.viewport,
      scale: Math.max(25, Math.min(200, scale)),
    }
  })),

  zoomIn: () => set((state) => {
    const nextScale = Math.min(200, state.viewport.scale + 10);
    return { viewport: { ...state.viewport, scale: nextScale } };
  }),

  zoomOut: () => set((state) => {
    const nextScale = Math.max(25, state.viewport.scale - 10);
    return { viewport: { ...state.viewport, scale: nextScale } };
  }),

  zoomReset: () => set((state) => ({
    viewport: { ...state.viewport, scale: 100 }
  })),

  setPreviewMode: (previewMode) => set({ previewMode }),

  setSelectedPageId: (selectedPageId) => set({ selectedPageId }),
}));
