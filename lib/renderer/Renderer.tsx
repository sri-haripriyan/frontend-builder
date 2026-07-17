"use client";

import React from "react";
import "./setup"; // Bootstraps and registers components automatically on load
import RenderNode from "./RenderNode";
import { ComponentNode } from "@/types/builder";

interface RendererProps {
  rootNode: ComponentNode;
}

export const Renderer: React.FC<RendererProps> = ({ rootNode }) => {
  return <RenderNode node={rootNode} />;
};

export default Renderer;
