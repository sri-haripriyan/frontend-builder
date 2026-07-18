"use client";

import { useProjectStore } from "@/store/projectStore";
import { useCanvasStore } from "@/store/canvasStore";
import { useSelectionStore } from "@/store/selectionStore";
import { Renderer } from "@/lib/renderer/Renderer";
import { RenderContextProvider } from "@/lib/renderer/RenderContext";
import { cn } from "@/lib/utils";

export default function Canvas() {
  const { activeProject } = useProjectStore();
  const { viewport, selectedPageId, previewMode } = useCanvasStore();
  const { selectedNodeId, setSelectedNodeId, hoveredNodeId, setHoveredNodeId } = useSelectionStore();

  const currentPage = activeProject?.pages.find((p) => p.id === selectedPageId);

  // Clear selections when clicking on the empty areas of the canvas background
  const handleCanvasBackgroundClick = () => {
    setSelectedNodeId(null);
  };

  // Viewport framing sizes based on zoom and device selector
  const deviceWidth = viewport.device === "mobile" ? "375px" : viewport.device === "tablet" ? "768px" : "100%";
  const deviceHeight = viewport.device === "mobile" ? "812px" : viewport.device === "tablet" ? "1024px" : "100%";
  const isDesktop = viewport.device === "desktop";

  return (
    <div 
      onClick={handleCanvasBackgroundClick}
      className="absolute inset-0 overflow-auto canvas-grid-pattern flex justify-center items-start p-10 custom-scrollbar select-none"
    >
      <div 
        style={{
          transform: `scale(${viewport.scale / 100})`,
          transformOrigin: "top center",
          width: deviceWidth,
          height: deviceHeight,
          transition: "transform 0.15s ease-out, width 0.3s ease-out, height 0.3s ease-out"
        }}
        className={cn(
          "bg-background text-foreground flex flex-col shadow-2xl relative border border-slate-900 rounded-xl overflow-hidden",
          isDesktop ? "w-full max-w-5xl h-full" : ""
        )}
      >
        {/* Simulated Browser Title Bar Header */}
        {!previewMode && (
          <div className="bg-slate-950 border-b border-slate-900 px-4 py-2 flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            
            <div className="mx-auto bg-slate-900 border border-slate-800/80 px-4 py-0.5 rounded text-[10px] text-slate-500 font-semibold w-72 truncate text-center">
              http://localhost:3000{currentPage?.path || "/"}
            </div>
          </div>
        )}

        {/* Dynamic visual page container node */}
        <div className="flex-1 bg-slate-950 p-6 overflow-y-auto custom-scrollbar text-slate-300 min-h-full">
          {currentPage ? (
            <RenderContextProvider
              value={{
                interactive: !previewMode,
                selectedNodeId,
                hoveredNodeId,
                onNodeClick: (nodeId) => setSelectedNodeId(nodeId),
                onNodeMouseEnter: (nodeId) => setHoveredNodeId(nodeId),
                onNodeMouseLeave: () => setHoveredNodeId(null),
              }}
            >
              <Renderer rootNode={currentPage.rootNode} />
            </RenderContextProvider>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-600 text-sm">
              Select a page template to begin rendering layout elements.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
