"use client";

import { useProjectStore } from "@/store/projectStore";
import { useCanvasStore } from "@/store/canvasStore";
import { useSelectionStore } from "@/store/selectionStore";
import { ComponentNode } from "@/types/builder";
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

  // Recursively render individual nodes as structured visual skeletons
  const renderNode = (node: ComponentNode): React.ReactNode => {
    const isSelected = selectedNodeId === node.id;
    const isHovered = hoveredNodeId === node.id;

    const handleSelect = (e: React.MouseEvent) => {
      e.stopPropagation();
      setSelectedNodeId(node.id);
    };

    const handleHover = (e: React.MouseEvent, hovered: boolean) => {
      e.stopPropagation();
      setHoveredNodeId(hovered ? node.id : null);
    };

    // Determine visual class names based on hover and selection state
    const itemClasses = cn(
      "relative rounded-lg transition duration-200",
      previewMode 
        ? "border border-transparent" 
        : cn(
            "border border-dashed p-3 min-h-[44px]",
            isSelected 
              ? "border-indigo-600 bg-indigo-500/5 ring-1 ring-indigo-600/50" 
              : isHovered 
                ? "border-indigo-400/80 bg-slate-900/10" 
                : "border-slate-800/40 hover:border-slate-800 bg-slate-900/5"
          )
    );

    let contentNode = null;

    switch (node.type) {
      case "container":
      case "grid":
      case "columns":
        contentNode = (
          <div className={cn("space-y-4", node.props.className)}>
            {node.children && node.children.length > 0 ? (
              node.children.map((child) => (
                <div key={child.id}>{renderNode(child)}</div>
              ))
            ) : (
              !previewMode && (
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider text-center py-6 border border-dashed border-slate-800/60 rounded bg-slate-950/20">
                  Empty {node.type}
                </div>
              )
            )}
          </div>
        );
        break;
      
      case "heading":
        contentNode = (
          <h2 className={cn("font-bold text-white", node.props.className)}>
            {node.props.text || "Heading element"}
          </h2>
        );
        break;

      case "text":
        contentNode = (
          <p className={cn("text-slate-300", node.props.className)}>
            {node.props.text || "Standard placeholder text block."}
          </p>
        );
        break;

      case "button":
        contentNode = (
          <button 
            type="button" 
            className={cn("px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-sm transition pointer-events-none", node.props.className)}
          >
            {node.props.text || "Click Trigger"}
          </button>
        );
        break;

      case "input":
        contentNode = (
          <input
            type="text"
            disabled
            placeholder={node.props.placeholder || "Enter text..."}
            className={cn("px-3 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs w-full text-slate-300", node.props.className)}
          />
        );
        break;

      default:
        contentNode = (
          <div className="text-xs text-slate-400 p-2 border border-slate-800 rounded bg-slate-950/50">
            {node.name} ({node.type})
          </div>
        );
    }

    return (
      <div
        onClick={handleSelect}
        onMouseEnter={(e) => handleHover(e, true)}
        onMouseLeave={(e) => handleHover(e, false)}
        className={itemClasses}
      >
        {/* Node Hover Label Badge */}
        {!previewMode && (isSelected || isHovered) && (
          <span className="absolute -top-2 left-2 z-10 text-[9px] font-bold bg-indigo-600 text-white px-1 rounded select-none uppercase tracking-wider">
            {node.name}
          </span>
        )}
        {contentNode}
      </div>
    );
  };

  // Viewport framing sizes based on zoom and device selector
  const deviceWidth = viewport.device === "mobile" ? "375px" : viewport.device === "tablet" ? "768px" : "100%";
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
          transition: "transform 0.15s ease-out, width 0.3s ease-out"
        }}
        className={cn(
          "bg-background text-foreground flex flex-col shadow-2xl relative border border-slate-900 rounded-xl overflow-hidden",
          isDesktop ? "w-full max-w-5xl" : ""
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
        <div className="flex-1 bg-slate-950 p-6 min-h-[600px] text-slate-300">
          {currentPage ? (
            renderNode(currentPage.rootNode)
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
