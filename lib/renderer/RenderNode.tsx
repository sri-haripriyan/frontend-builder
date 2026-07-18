"use client";

import React from "react";
import { ComponentNode } from "@/types/builder";
import { componentRegistry } from "./registry";
import { useRenderContext } from "./RenderContext";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";
import DraggableCanvasNode from "@/builder/components/DraggableCanvasNode";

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

  const acceptsChildren = !!definition.allowedChildren;

  // Recursively map child nodes to elements
  let childElements = node.children && node.children.length > 0
    ? node.children.map((child) => (
        <RenderNode key={child.id} node={child} />
      ))
    : undefined;

  // If container is empty in editor mode, display a nice placeholder
  if (interactive && acceptsChildren && (!node.children || node.children.length === 0)) {
    childElements = (
      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider text-center py-8 border border-dashed border-slate-800/50 rounded bg-slate-950/30">
        Drop components here
      </div>
    ) as any;
  }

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

  // 3. Render in Editor Canvas (Wrapped with DraggableCanvasNode wrapper)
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
    <DraggableCanvasNode
      node={node}
      acceptsChildren={acceptsChildren}
      onSelect={handleClick}
      onHover={(e, hovered) => (hovered ? handleMouseEnter(e) : handleMouseLeave(e))}
      isSelected={isSelected}
      isHovered={isHovered}
    >
      <RenderComponent id={node.id} props={node.props}>
        {childElements}
      </RenderComponent>
    </DraggableCanvasNode>
  );
};

export default RenderNode;
