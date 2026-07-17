"use client";

import React from "react";
import { ComponentNode } from "@/types/builder";
import { componentRegistry } from "./registry";
import { useRenderContext } from "./RenderContext";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

interface RenderNodeProps {
  node: ComponentNode;
}

export const RenderNode: React.FC<RenderNodeProps> = ({ node }) => {
  const { 
    interactive, 
    selectedNodeId, 
    hoveredNodeId, 
    onNodeClick, 
    onNodeMouseEnter, 
    onNodeMouseLeave 
  } = useRenderContext();

  // Find component in registry
  const definition = componentRegistry.get(node.type);

  // Recursively map child nodes to elements
  const childElements = node.children && node.children.length > 0
    ? node.children.map((child) => (
        <RenderNode key={child.id} node={child} />
      ))
    : undefined;

  // 1. Handle Unregistered Fallback
  if (!definition) {
    return (
      <div className="p-4 border border-dashed border-red-500/30 rounded-lg bg-red-950/10 text-red-400 flex items-center gap-2.5 my-2">
        <AlertCircle size={16} className="flex-shrink-0" />
        <div className="text-left">
          <p className="text-xs font-bold uppercase tracking-wider">Unknown Node Type: &quot;{node.type}&quot;</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Please register component type in Registry setup.</p>
        </div>
      </div>
    );
  }

  const RenderComponent = definition.render;

  // 2. Render in Production / Preview (Pure Output)
  if (!interactive) {
    return (
      <RenderComponent id={node.id} props={node.props}>
        {childElements}
      </RenderComponent>
    );
  }

  // 3. Render in Editor Canvas (Wrapped with controls)
  const isSelected = selectedNodeId === node.id;
  const isHovered = hoveredNodeId === node.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNodeClick) {
      onNodeClick(node.id, e);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNodeMouseEnter) {
      onNodeMouseEnter(node.id, e);
    }
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNodeMouseLeave) {
      onNodeMouseLeave(node.id, e);
    }
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative transition-all duration-150 rounded-lg",
        isSelected 
          ? "outline outline-2 outline-indigo-600 outline-offset-1 ring-2 ring-indigo-600/30 bg-indigo-500/[0.01]" 
          : isHovered 
            ? "outline outline-1 outline-indigo-400/80 outline-offset-1 bg-slate-900/[0.02]" 
            : "hover:outline hover:outline-1 hover:outline-slate-800/40 bg-transparent"
      )}
    >
      {/* Node label overlay for layout hierarchy */}
      {(isSelected || isHovered) && (
        <span className="absolute -top-2.5 left-2 z-10 text-[9px] font-bold bg-indigo-600 text-white px-1.5 py-0.5 rounded leading-none select-none uppercase tracking-widest shadow-sm shadow-indigo-600/10">
          {node.name}
        </span>
      )}
      
      {/* Render Component */}
      <RenderComponent id={node.id} props={node.props}>
        {childElements}
      </RenderComponent>
    </div>
  );
};

export default RenderNode;
