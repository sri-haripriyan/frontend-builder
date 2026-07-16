"use client";

import { useProjectStore } from "@/store/projectStore";
import { useCanvasStore } from "@/store/canvasStore";
import { useSelectionStore } from "@/store/selectionStore";
import { ComponentNode } from "@/types/builder";
import { 
  CloudLightning, 
  HelpCircle, 
  MapPin, 
  Maximize2, 
  Palette,
  Terminal
} from "lucide-react";

export default function StatusBar() {
  const { activeProject } = useProjectStore();
  const { selectedPageId, viewport } = useCanvasStore();
  const { selectedNodeId, setSelectedNodeId } = useSelectionStore();

  const currentPage = activeProject?.pages.find((p) => p.id === selectedPageId);

  // Recursively search for path from root to target selected node to build breadcrumbs
  const findSelectionPath = (
    node: ComponentNode,
    targetId: string,
    currentPath: ComponentNode[] = []
  ): ComponentNode[] | null => {
    if (node.id === targetId) {
      return [...currentPath, node];
    }
    
    for (const child of node.children) {
      const result = findSelectionPath(child, targetId, [...currentPath, node]);
      if (result) return result;
    }
    
    return null;
  };

  const breadcrumbs = currentPage && selectedNodeId
    ? findSelectionPath(currentPage.rootNode, selectedNodeId)
    : null;

  return (
    <div className="w-full h-8 flex items-center justify-between px-4 bg-slate-950 text-slate-400 text-[10px] font-semibold border-t border-slate-900">
      
      {/* Left side: Node Breadcrumbs */}
      <div className="flex items-center gap-1.5 truncate">
        <Terminal size={11} className="text-slate-500 flex-shrink-0" />
        {breadcrumbs ? (
          <div className="flex items-center gap-1 truncate select-none">
            {breadcrumbs.map((node, index) => (
              <span key={node.id} className="flex items-center gap-1">
                {index > 0 && <span className="text-slate-700 font-bold">&gt;</span>}
                <button
                  onClick={() => setSelectedNodeId(node.id)}
                  className="hover:text-indigo-400 transition hover:underline"
                >
                  {node.name}
                </button>
              </span>
            ))}
          </div>
        ) : (
          <span className="text-slate-600">No element selected</span>
        )}
      </div>

      {/* Right side: Viewport width, page path, theme mode, sync state */}
      <div className="flex items-center gap-5 flex-shrink-0">
        {/* Dimensions */}
        <span className="flex items-center gap-1 border-r border-slate-900 pr-4">
          <Maximize2 size={10} className="text-slate-600" />
          <span>
            {viewport.width} x {viewport.height} px
          </span>
        </span>

        {/* Route Path */}
        <span className="flex items-center gap-1 border-r border-slate-900 pr-4">
          <MapPin size={10} className="text-slate-600" />
          <span>{currentPage?.path || "/"}</span>
        </span>

        {/* Theme indicator */}
        {activeProject && (
          <span className="flex items-center gap-1 border-r border-slate-900 pr-4">
            <Palette size={10} className="text-slate-600" />
            <span className="capitalize">{activeProject.theme.mode} Mode</span>
          </span>
        )}

        {/* Sync */}
        <span className="flex items-center gap-1.5 text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full select-none">
          <CloudLightning size={10} />
          <span>Local Draft Mode</span>
        </span>
      </div>

    </div>
  );
}
