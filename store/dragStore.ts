import { create } from "zustand";
import { ComponentNode } from "@/types/builder";

interface DragState {
  activeDragId: string | null;
  activeDragType: string | null;
  activeDragNode: ComponentNode | null;
  isDraggingFromSidebar: boolean;
  dropTargetId: string | null;
  dropPosition: "before" | "after" | "inside" | null;
  
  // Actions
  startDrag: (
    dragId: string, 
    dragType: string, 
    node: ComponentNode | null, 
    fromSidebar: boolean
  ) => void;
  updateDragOver: (
    targetId: string | null, 
    position: "before" | "after" | "inside" | null
  ) => void;
  endDrag: () => void;
  cancelDrag: () => void;
}

export const useDragStore = create<DragState>((set) => ({
  activeDragId: null,
  activeDragType: null,
  activeDragNode: null,
  isDraggingFromSidebar: false,
  dropTargetId: null,
  dropPosition: null,

  startDrag: (activeDragId, activeDragType, activeDragNode, isDraggingFromSidebar) => set({
    activeDragId,
    activeDragType,
    activeDragNode,
    isDraggingFromSidebar,
    dropTargetId: null,
    dropPosition: null,
  }),

  updateDragOver: (dropTargetId, dropPosition) => set({
    dropTargetId,
    dropPosition,
  }),

  endDrag: () => set({
    activeDragId: null,
    activeDragType: null,
    activeDragNode: null,
    isDraggingFromSidebar: false,
    dropTargetId: null,
    dropPosition: null,
  }),

  cancelDrag: () => set({
    activeDragId: null,
    activeDragType: null,
    activeDragNode: null,
    isDraggingFromSidebar: false,
    dropTargetId: null,
    dropPosition: null,
  }),
}));
export default useDragStore;
