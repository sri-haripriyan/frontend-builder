"use client";

import React from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  rectIntersection,
  CollisionDetection
} from "@dnd-kit/core";
import Toolbar from "./Toolbar";
import Sidebar from "./Sidebar";
import Canvas from "./Canvas";
import Inspector from "./Inspector";
import StatusBar from "./StatusBar";
import { useCanvasStore } from "@/store/canvasStore";
import { useProjectStore } from "@/store/projectStore";
import { useDragStore } from "@/store/dragStore";
import { useHistoryStore } from "@/store/historyStore";
import { componentRegistry } from "@/lib/renderer/registry";
import { findNode, findParent, isDescendant, insertNode, removeNode, moveNode } from "@/lib/tree";
import { generateId } from "@/lib/utils";
import { ComponentNode } from "@/types/builder";

export default function EditorShell() {
  const { previewMode, selectedPageId } = useCanvasStore();
  const { activeProject, updateActiveProjectPage } = useProjectStore();
  const { recordState } = useHistoryStore();
  const { startDrag, updateDragOver, endDrag, cancelDrag, activeDragId, activeDragType } = useDragStore();

  const currentPage = activeProject?.pages.find((p) => p.id === selectedPageId);

  // Set up sensors: configure pointer movement distance threshold to decouple select-clicks from drags
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    })
  );

  // Custom collision detection: sorts droppables by area size (smallest first).
  // Prioritizes matching the deepest nested droppables under the pointer coordinates.
  const customCollisionDetection: CollisionDetection = (args) => {
    const pointerCollisions = rectIntersection(args);
    if (pointerCollisions.length === 0) return [];

    const sorted = [...pointerCollisions].sort((a, b) => {
      const aRect = a.data?.droppableRect;
      const bRect = b.data?.droppableRect;
      if (!aRect || !bRect) return 0;
      const aArea = aRect.width * aRect.height;
      const bArea = bRect.width * bRect.height;
      return aArea - bArea; // Smallest surface area matching first
    });

    return sorted;
  };

  // 1. Drag Started
  const handleDragStart = (event: DragStartEvent) => {
    const activeId = String(event.active.id);
    const isPaletteItem = activeId.startsWith("palette-");
    
    if (isPaletteItem) {
      const type = activeId.replace("palette-", "");
      startDrag(activeId, type, null, true);
    } else {
      const node = event.active.data.current?.node as ComponentNode;
      if (node) {
        startDrag(activeId, node.type, node, false);
      }
    }
  };

  // 2. Drag Hover / Movement over Canvas Nodes
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || !currentPage) {
      updateDragOver(null, null);
      return;
    }

    const targetId = String(over.id);
    const targetNode = over.data.current?.node as ComponentNode;
    const acceptsChildren = !!over.data.current?.acceptsChildren;
    
    const activeId = String(active.id);
    const activeType = active.data.current?.type as string;
    const isPalette = activeId.startsWith("palette-");

    // validation 1: If dragging canvas node, prevent dropping onto self or nested children
    if (!isPalette) {
      if (activeId === targetId) {
        updateDragOver(null, null);
        return;
      }
      if (isDescendant(currentPage.rootNode, activeId, targetId)) {
        updateDragOver(null, null);
        return;
      }
    }

    // Resolve pointer relative coordinates to calculate 'before', 'after', or 'inside'
    const rect = document.getElementById(targetId)?.getBoundingClientRect();
    let position: "before" | "after" | "inside" = "inside";

    if (rect && event.pointer.client) {
      const clientY = event.pointer.client.y;
      const clientX = event.pointer.client.x;
      const hoverY = clientY - rect.top;
      const hoverX = clientX - rect.left;
      const height = rect.height;
      const width = rect.width;

      if (acceptsChildren) {
        const isRow = targetNode?.type === "row";
        if (isRow) {
          if (hoverX < width * 0.25) position = "before";
          else if (hoverX > width * 0.75) position = "after";
          else position = "inside";
        } else {
          if (hoverY < height * 0.25) position = "before";
          else if (hoverY > height * 0.75) position = "after";
          else position = "inside";
        }
      } else {
        position = hoverY < height * 0.5 ? "before" : "after";
      }
    }

    // validation 2: Enforce Component Registry allowedChildren rules
    let isValidDrop = true;

    if (position === "inside") {
      const targetDefinition = componentRegistry.get(targetNode.type);
      if (targetDefinition?.allowedChildren) {
        isValidDrop = targetDefinition.allowedChildren.includes(activeType);
      } else {
        isValidDrop = false; // Doesn't accept children at all
      }
    } else {
      // Sibling drop validation: check target node's parent allowedChildren rules
      const parent = findParent(currentPage.rootNode, targetId);
      if (parent) {
        const parentDefinition = componentRegistry.get(parent.type);
        if (parentDefinition?.allowedChildren) {
          isValidDrop = parentDefinition.allowedChildren.includes(activeType);
        }
      } else {
        // Can't drop siblings around root node
        isValidDrop = false;
      }
    }

    if (isValidDrop) {
      updateDragOver(targetId, position);
    } else {
      updateDragOver(null, null);
    }
  };

  // 3. Drag Completed (Process tree insertion / move)
  const handleDragEnd = (event: DragEndEvent) => {
    const { active } = event;
    const { dropTargetId, dropPosition, isDraggingFromSidebar } = useDragStore.getState();

    // Reset store states
    endDrag();

    if (!dropTargetId || !dropPosition || !currentPage) {
      return;
    }

    const activeId = String(active.id);
    const activeType = active.data.current?.type as string;

    // 1. Resolve Node instance to inject
    let nodeToInsert: ComponentNode;

    if (isDraggingFromSidebar) {
      const definition = componentRegistry.get(activeType);
      const generatedId = generateId(activeType);
      nodeToInsert = {
        id: generatedId,
        type: activeType,
        name: `${definition?.displayName || activeType} ${Date.now().toString().slice(-4)}`,
        props: JSON.parse(JSON.stringify(definition?.defaultProps || {})),
        children: [],
      };
    } else {
      const existing = findNode(currentPage.rootNode, activeId);
      if (!existing) return;
      nodeToInsert = existing;
    }

    // 2. Perform Tree modifications
    let updatedRoot = currentPage.rootNode;

    // Save history snapshot first
    recordState(currentPage.rootNode);

    if (dropPosition === "inside") {
      if (isDraggingFromSidebar) {
        updatedRoot = insertNode(currentPage.rootNode, dropTargetId, nodeToInsert);
      } else {
        updatedRoot = moveNode(currentPage.rootNode, activeId, dropTargetId, -1);
      }
    } else {
      // Sibling placement: target direct parent
      const parent = findParent(currentPage.rootNode, dropTargetId);
      if (parent) {
        const targetIndex = parent.children.findIndex((c) => c.id === dropTargetId);
        const indexShift = dropPosition === "before" ? 0 : 1;
        const targetInsertIndex = targetIndex + indexShift;

        if (isDraggingFromSidebar) {
          updatedRoot = insertNode(currentPage.rootNode, parent.id, nodeToInsert, targetInsertIndex);
        } else {
          // Compensate shift index offset if moving within the same parent from left to right
          let finalInsertIndex = targetInsertIndex;
          const originalParent = findParent(currentPage.rootNode, activeId);
          
          if (originalParent && originalParent.id === parent.id) {
            const originalIndex = originalParent.children.findIndex((c) => c.id === activeId);
            if (originalIndex !== -1 && originalIndex < targetInsertIndex) {
              finalInsertIndex = Math.max(0, targetInsertIndex - 1);
            }
          }
          
          updatedRoot = moveNode(currentPage.rootNode, activeId, parent.id, finalInsertIndex);
        }
      }
    }

    // 3. Save new tree to store
    updateActiveProjectPage(selectedPageId, { rootNode: updatedRoot });
  };

  const handleDragCancel = () => {
    cancelDrag();
  };

  const shellGridStyle = {
    display: "grid",
    gridTemplateRows: "52px minmax(0, 1fr) 32px",
    gridTemplateColumns: previewMode ? "0px 1fr 0px" : "280px minmax(0, 1fr) 320px",
    gridTemplateAreas: `
      "toolbar toolbar toolbar"
      "sidebar canvas inspector"
      "statusbar statusbar statusbar"
    `,
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={customCollisionDetection}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div style={shellGridStyle} className="bg-slate-950 text-slate-100 font-sans select-none antialiased">
        {/* 1. Toolbar */}
        <div style={{ gridArea: "toolbar" }} className="z-30 border-b border-slate-900">
          <Toolbar />
        </div>
        
        {/* 2. Sidebar Panel */}
        <div 
          style={{ gridArea: "sidebar" }} 
          className={`z-20 overflow-hidden border-r border-slate-900 bg-slate-950/40 backdrop-blur-md transition-all duration-300 ${
            previewMode ? "pointer-events-none opacity-0 border-none" : "opacity-100"
          }`}
        >
          <Sidebar />
        </div>

        {/* 3. Central Interactive Canvas */}
        <div style={{ gridArea: "canvas" }} className="z-10 bg-canvas-bg overflow-hidden relative">
          <Canvas />
        </div>

        {/* 4. Properties Inspector */}
        <div 
          style={{ gridArea: "inspector" }} 
          className={`z-20 overflow-hidden border-l border-slate-900 bg-slate-950/40 backdrop-blur-md transition-all duration-300 ${
            previewMode ? "pointer-events-none opacity-0 border-none" : "opacity-100"
          }`}
        >
          <Inspector />
        </div>

        {/* 5. Bottom Status Bar */}
        <div style={{ gridArea: "statusbar" }} className="z-30 border-t border-slate-900 bg-slate-950 flex items-center">
          <StatusBar />
        </div>
      </div>

      {/* Drag preview overlay */}
      <DragOverlay dropAnimation={null}>
        {activeDragId ? (
          <div className="px-4.5 py-2.5 bg-indigo-600/90 text-white border border-indigo-500 rounded-lg shadow-2xl font-bold text-xs flex items-center gap-2 select-none opacity-80 cursor-grabbing animate-pulse">
            <span>➕</span>
            <span className="uppercase tracking-widest">{activeDragType}</span>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
