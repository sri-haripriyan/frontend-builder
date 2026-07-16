import { create } from "zustand";
import { ComponentNode } from "@/types/builder";

interface HistoryState {
  past: ComponentNode[];
  future: ComponentNode[];
  
  // Actions
  recordState: (currentState: ComponentNode) => void;
  undo: (currentState: ComponentNode) => ComponentNode | null;
  redo: (currentState: ComponentNode) => ComponentNode | null;
  clearHistory: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

const MAX_HISTORY = 50;

export const useHistoryStore = create<HistoryState>((set, get) => ({
  past: [],
  future: [],

  recordState: (currentState) => {
    // Perform a deep copy of the tree to prevent mutated references in the history stack
    const stateSnapshot = JSON.parse(JSON.stringify(currentState));
    
    set((state) => {
      const newPast = [...state.past, stateSnapshot];
      if (newPast.length > MAX_HISTORY) {
        newPast.shift();
      }
      return {
        past: newPast,
        future: [], // clear redo stack on new action
      };
    });
  },

  undo: (currentState) => {
    const { past } = get();
    if (past.length === 0) return null;

    const previousState = past[past.length - 1];
    const newPast = past.slice(0, -1);
    const currentSnapshot = JSON.parse(JSON.stringify(currentState));

    set((state) => ({
      past: newPast,
      future: [currentSnapshot, ...state.future],
    }));

    return previousState;
  },

  redo: (currentState) => {
    const { future } = get();
    if (future.length === 0) return null;

    const nextState = future[0];
    const newFuture = future.slice(1);
    const currentSnapshot = JSON.parse(JSON.stringify(currentState));

    set((state) => ({
      past: [...state.past, currentSnapshot],
      future: newFuture,
    }));

    return nextState;
  },

  clearHistory: () => set({ past: [], future: [] }),

  canUndo: () => get().past.length > 0,
  canRedo: () => get().future.length > 0,
}));
