"use client";

import React from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { ComponentNode } from "@/types/builder";
import { useDragStore } from "@/store/dragStore";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";

interface DraggableCanvasNodeProps {
  node: ComponentNode;
  children: React.ReactNode;
  acceptsChildren: boolean;
  onSelect: (e: React.MouseEvent) => void;
  onHover: (e: React.MouseEvent, hovered: boolean) => void;
  isSelected: boolean;
  isHovered: boolean;
}

export default function DraggableCanvasNode({
  node,
  children,
  acceptsChildren,
  onSelect,
  onHover,
  isSelected,
  isHovered,
}: DraggableCanvasNodeProps) {
  // 1. Draggable Setup (for moving existing nodes)
  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    isDragging,
  } = useDraggable({
    id: node.id,
    data: {
      type: node.type,
      node,
    },
  });

  // 2. Droppable Setup (for receiving sibling drops or nesting drops)
  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: node.id,
    data: {
      type: node.type,
      acceptsChildren,
      node,
    },
  });

  const { dropTargetId, dropPosition, activeDragId } = useDragStore();

  const isCurrentDropTarget = dropTargetId === node.id;

  // Render visual drop indicator lines or border highlights depending on dropPosition
  const showLineBefore = isCurrentDropTarget && dropPosition === "before";
  const showLineAfter = isCurrentDropTarget && dropPosition === "after";
  const showNestingHighlight = isCurrentDropTarget && dropPosition === "inside" && acceptsChildren;

  // Combinatory reference setter
  const setCombinedRef = (element: HTMLDivElement | null) => {
    setDragRef(element);
    setDropRef(element);
  };

  return (
    <div
      ref={setCombinedRef}
      onMouseEnter={(e) => onHover(e, true)}
      onMouseLeave={(e) => onHover(e, false)}
      onClick={onSelect}
      className={cn(
        "relative transition-all duration-150 rounded-lg group/node",
        isDragging && "opacity-25 outline border-slate-800 bg-slate-950/20",
        isSelected 
          ? "outline outline-2 outline-indigo-600 outline-offset-1 ring-2 ring-indigo-600/30" 
          : isHovered 
            ? "outline outline-1 outline-indigo-400/80 outline-offset-1" 
            : "hover:outline hover:outline-1 hover:outline-slate-800/40 bg-transparent",
        showNestingHighlight && "bg-emerald-500/10 outline-2 outline-dashed outline-emerald-500 outline-offset-1"
      )}
    >
      {/* Sibling Insertion Indicators (Before) */}
      {showLineBefore && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500 rounded z-40 transform -translate-y-1 animate-pulse shadow-md shadow-indigo-500/50" />
      )}

      {/* Grip Handle and Type Badge (Visible on selection/hover) */}
      {(isSelected || isHovered) && !isDragging && (
        <div className="absolute -top-3.5 left-2 z-30 flex items-center gap-1 bg-indigo-600 text-white px-1.5 py-0.5 rounded text-[8px] font-bold select-none uppercase tracking-widest shadow-md leading-none">
          {/* Grip handle for dragging */}
          <div
            {...listeners}
            {...attributes}
            className="cursor-grab active:cursor-grabbing mr-0.5 hover:text-indigo-200 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <GripVertical size={9} className="inline" />
          </div>
          <span>{node.name}</span>
        </div>
      )}

      {/* Render Visual Children / Core Element */}
      <div className="w-full h-full">{children}</div>

      {/* Sibling Insertion Indicators (After) */}
      {showLineAfter && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 rounded z-40 transform translate-y-1 animate-pulse shadow-md shadow-indigo-500/50" />
      )}
    </div>
  );
}
