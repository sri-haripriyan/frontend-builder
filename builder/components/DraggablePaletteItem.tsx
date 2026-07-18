"use client";

import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DraggablePaletteItemProps {
  type: string;
  name: string;
  icon: LucideIcon;
  desc: string;
}

export default function DraggablePaletteItem({ 
  type, 
  name, 
  icon: Icon, 
  desc 
}: DraggablePaletteItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: {
      isPaletteItem: true,
      type,
    },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        "group flex items-center gap-3 p-2.5 bg-slate-900/30 hover:bg-indigo-950/20 border border-slate-900/80 hover:border-indigo-500/30 rounded-lg cursor-grab active:cursor-grabbing transition duration-150 select-none",
        isDragging && "opacity-40 border-indigo-600 bg-indigo-500/10 cursor-grabbing"
      )}
    >
      <div className="p-2 bg-slate-900 border border-slate-800 group-hover:bg-indigo-600 group-hover:text-white rounded-md text-slate-400 transition">
        <Icon size={16} />
      </div>
      <div>
        <h5 className="text-xs font-semibold text-slate-200 group-hover:text-indigo-300 transition">
          {name}
        </h5>
        <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
          {desc}
        </p>
      </div>
    </div>
  );
}
export type { DraggablePaletteItemProps };
