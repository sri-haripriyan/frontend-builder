"use client";

import React, { createContext, useContext } from "react";

export interface RenderContextProps {
  interactive: boolean; // True when rendered in editor canvas, false in preview/production mode
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  onNodeClick?: (nodeId: string, event: React.MouseEvent) => void;
  onNodeMouseEnter?: (nodeId: string, event: React.MouseEvent) => void;
  onNodeMouseLeave?: (nodeId: string, event: React.MouseEvent) => void;
}

const RenderContext = createContext<RenderContextProps>({
  interactive: false,
  selectedNodeId: null,
  hoveredNodeId: null,
});

export const RenderContextProvider = RenderContext.Provider;

export function useRenderContext() {
  return useContext(RenderContext);
}
export default RenderContext;
