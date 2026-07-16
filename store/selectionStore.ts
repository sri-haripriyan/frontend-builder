import { create } from "zustand";

interface SelectionState {
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  
  // Actions
  setSelectedNodeId: (nodeId: string | null) => void;
  setHoveredNodeId: (nodeId: string | null) => void;
  clearSelection: () => void;
}

export const useSelectionStore = create<SelectionState>((set) => ({
  selectedNodeId: null,
  hoveredNodeId: null,

  setSelectedNodeId: (selectedNodeId) => set({ selectedNodeId }),
  setHoveredNodeId: (hoveredNodeId) => set({ hoveredNodeId }),
  clearSelection: () => set({ selectedNodeId: null, hoveredNodeId: null }),
}));
