"use client";

import { useProjectStore } from "@/store/projectStore";
import { useCanvasStore } from "@/store/canvasStore";
import { useSelectionStore } from "@/store/selectionStore";
import { useHistoryStore } from "@/store/historyStore";
import { findNodeById, updateNodeProps } from "@/lib/tree";
import { Settings, Sliders, Type, Grid3X3, Layers } from "lucide-react";

export default function Inspector() {
  const { activeProject, updateActiveProjectPage } = useProjectStore();
  const { selectedPageId } = useCanvasStore();
  const { selectedNodeId } = useSelectionStore();
  const { recordState } = useHistoryStore();

  const currentPage = activeProject?.pages.find((p) => p.id === selectedPageId);
  const selectedNode = currentPage && selectedNodeId 
    ? findNodeById(currentPage.rootNode, selectedNodeId) 
    : null;

  // Handle changing properties of the selected component node
  const handlePropChange = (key: string, value: any) => {
    if (!currentPage || !selectedNodeId) return;

    // 1. Record snapshot for undo state history
    recordState(currentPage.rootNode);

    // 2. Immutably update the properties of the selected node
    const updatedRoot = updateNodeProps(currentPage.rootNode, selectedNodeId, { [key]: value });

    // 3. Update the page state in the project store
    updateActiveProjectPage(selectedPageId, { rootNode: updatedRoot });
  };

  // Helper to handle input changes on text elements
  const hasTextProp = selectedNode && ["text", "heading", "button"].includes(selectedNode.type);
  const hasPlaceholderProp = selectedNode && ["input"].includes(selectedNode.type);

  return (
    <div className="h-full flex flex-col bg-slate-950/40 backdrop-blur-md">
      
      {/* Header Panel */}
      <div className="p-3 bg-slate-950 border-b border-slate-900 flex items-center gap-2">
        <Settings size={14} className="text-indigo-400" />
        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Properties Inspector
        </span>
      </div>

      {/* Inspector Details */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">
        {selectedNode ? (
          <div className="space-y-6">
            
            {/* Meta Segment */}
            <div className="p-3.5 bg-slate-900/30 border border-slate-900 rounded-lg space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Selected Element</span>
                <span className="text-[9px] font-extrabold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1 rounded uppercase tracking-wider">
                  {selectedNode.type}
                </span>
              </div>
              <h4 className="text-xs font-semibold text-slate-200 truncate mt-1">
                {selectedNode.name}
              </h4>
              <p className="text-[10px] text-slate-500">ID: {selectedNode.id}</p>
            </div>

            {/* Content Properties Form */}
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-900 pb-1.5 pl-0.5">
                <Type size={12} />
                <span>Content Configuration</span>
              </h5>

              {/* Text Edit Block */}
              {hasTextProp && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-0.5">
                    Display Text
                  </label>
                  <input
                    type="text"
                    value={selectedNode.props.text || ""}
                    onChange={(e) => handlePropChange("text", e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-md text-slate-200 transition"
                  />
                </div>
              )}

              {/* Input Placeholder Edit Block */}
              {hasPlaceholderProp && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-0.5">
                    Input Placeholder
                  </label>
                  <input
                    type="text"
                    value={selectedNode.props.placeholder || ""}
                    onChange={(e) => handlePropChange("placeholder", e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-md text-slate-200 transition"
                  />
                </div>
              )}

              {/* Custom CSS Style classes */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-0.5">
                  Tailwind CSS Classes
                </label>
                <textarea
                  value={selectedNode.props.className || ""}
                  onChange={(e) => handlePropChange("className", e.target.value)}
                  className="w-full h-20 px-3 py-1.5 text-xs bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-md text-slate-200 resize-none transition"
                  placeholder="e.g. text-center font-bold bg-slate-900 border border-slate-800 rounded p-4"
                />
              </div>
            </div>

            {/* Layout parameters */}
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-900 pb-1.5 pl-0.5">
                <Sliders size={12} />
                <span>Layout Spacers</span>
              </h5>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-0.5">
                    Padding
                  </label>
                  <select
                    value={selectedNode.props.padding || "none"}
                    onChange={(e) => handlePropChange("padding", e.target.value)}
                    className="w-full px-2 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-md focus:outline-none text-slate-300"
                  >
                    <option value="none">None</option>
                    <option value="p-2">Small (8px)</option>
                    <option value="p-4">Medium (16px)</option>
                    <option value="p-8">Large (32px)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-0.5">
                    Margin
                  </label>
                  <select
                    value={selectedNode.props.margin || "none"}
                    onChange={(e) => handlePropChange("margin", e.target.value)}
                    className="w-full px-2 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-md focus:outline-none text-slate-300"
                  >
                    <option value="none">None</option>
                    <option value="m-2">Small (8px)</option>
                    <option value="m-4">Medium (16px)</option>
                    <option value="m-8">Large (32px)</option>
                  </select>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="p-3 bg-slate-900 rounded-full text-slate-500">
              <Layers size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">No element selected</p>
              <p className="text-[10px] text-slate-500 mt-1 max-w-[180px]">
                Click on any canvas layout block or layer node to inspect its styling controls.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
