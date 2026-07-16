"use client";

import { useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useCanvasStore } from "@/store/canvasStore";
import { useSelectionStore } from "@/store/selectionStore";
import { ComponentNode } from "@/types/builder";
import { 
  Square, 
  Type, 
  MousePointer, 
  Image, 
  Menu, 
  Layers, 
  Sparkles, 
  Grid, 
  Columns,
  PlaySquare,
  FormInput,
  FolderOpen
} from "lucide-react";

// List of available components that can be used in the builder
const paletteComponents = [
  {
    category: "Layout",
    items: [
      { type: "container", name: "Container", icon: Square, desc: "A standard flexible container box" },
      { type: "grid", name: "Grid Layout", icon: Grid, desc: "Multicolumn CSS Grid template container" },
      { type: "columns", name: "Columns", icon: Columns, desc: "Flexible row wrapper for side-by-side elements" },
    ]
  },
  {
    category: "Basic",
    items: [
      { type: "text", name: "Text Block", icon: Type, desc: "Standard paragraph block element" },
      { type: "heading", name: "Heading", icon: Type, desc: "Responsive SEO optimized title h1-h6" },
      { type: "button", name: "Button", icon: MousePointer, desc: "Clickable action trigger" },
    ]
  },
  {
    category: "Form",
    items: [
      { type: "input", name: "Text Input", icon: FormInput, desc: "Single line user input field" },
      { type: "textarea", name: "Textarea", icon: FormInput, desc: "Multi line user text entry box" },
    ]
  },
  {
    category: "Media",
    items: [
      { type: "image", name: "Image Box", icon: Image, desc: "Customizable visual asset frame" },
      { type: "video", name: "Video Embed", icon: PlaySquare, desc: "Responsive video stream overlay container" },
    ]
  }
];

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState<"palette" | "layers">("palette");
  const { activeProject } = useProjectStore();
  const { selectedPageId } = useCanvasStore();
  const { selectedNodeId, setSelectedNodeId, hoveredNodeId, setHoveredNodeId } = useSelectionStore();

  const currentPage = activeProject?.pages.find((p) => p.id === selectedPageId);

  // Recursively render tree layers
  const renderLayerNode = (node: ComponentNode, depth = 0) => {
    const isSelected = selectedNodeId === node.id;
    const isHovered = hoveredNodeId === node.id;
    
    return (
      <div key={node.id} className="space-y-0.5">
        <div
          className={`flex items-center justify-between px-2.5 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer select-none transition-all duration-150 ${
            isSelected 
              ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/10" 
              : isHovered 
                ? "bg-slate-900 text-slate-200" 
                : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-300"
          }`}
          style={{ paddingLeft: `${depth * 14 + 10}px` }}
          onClick={() => setSelectedNodeId(node.id)}
          onMouseEnter={() => setHoveredNodeId(node.id)}
          onMouseLeave={() => setHoveredNodeId(null)}
        >
          <div className="flex items-center gap-2 truncate">
            <span className="opacity-60">{node.type === "container" ? "📂" : "📄"}</span>
            <span className="truncate">{node.name}</span>
          </div>
          
          <span className="text-[9px] uppercase font-bold tracking-wider opacity-50 text-[10px]">
            {node.type}
          </span>
        </div>
        
        {node.children && node.children.map((child) => renderLayerNode(child, depth + 1))}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-slate-950/40 backdrop-blur-md">
      
      {/* Sidebar Tabs */}
      <div className="flex border-b border-slate-900 p-2.5 gap-2">
        <button
          onClick={() => setActiveTab("palette")}
          className={`flex-1 py-1.5 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition ${
            activeTab === "palette"
              ? "bg-slate-900 text-white border border-slate-800"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Sparkles size={12} />
          <span>Components</span>
        </button>
        
        <button
          onClick={() => setActiveTab("layers")}
          className={`flex-1 py-1.5 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition ${
            activeTab === "layers"
              ? "bg-slate-900 text-white border border-slate-800"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Layers size={12} />
          <span>Layers Tree</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {activeTab === "palette" ? (
          /* Component Palette */
          <div className="space-y-6">
            {paletteComponents.map((group) => (
              <div key={group.category} className="space-y-2.5">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">
                  {group.category}
                </h4>
                
                <div className="grid grid-cols-1 gap-2">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.type}
                        className="group flex items-center gap-3 p-2.5 bg-slate-900/30 hover:bg-indigo-950/20 border border-slate-900/80 hover:border-indigo-500/30 rounded-lg cursor-grab active:cursor-grabbing transition duration-150"
                      >
                        <div className="p-2 bg-slate-900 border border-slate-800 group-hover:bg-indigo-600 group-hover:text-white rounded-md text-slate-400 transition">
                          <Icon size={16} />
                        </div>
                        <div>
                          <h5 className="text-xs font-semibold text-slate-200 group-hover:text-indigo-300 transition">
                            {item.name}
                          </h5>
                          <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Layers Outline Tree */
          <div className="space-y-1">
            {currentPage ? (
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-3 px-1">
                  <FolderOpen size={13} />
                  <span>{currentPage.name} page nodes</span>
                </div>
                {renderLayerNode(currentPage.rootNode)}
              </div>
            ) : (
              <p className="text-xs text-slate-600 text-center mt-4">Select a page to see its layers tree.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
