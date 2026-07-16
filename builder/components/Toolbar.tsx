"use client";

import Link from "next/link";
import { useProjectStore } from "@/store/projectStore";
import { useCanvasStore } from "@/store/canvasStore";
import { useHistoryStore } from "@/store/historyStore";
import { 
  ArrowLeft, 
  Undo2, 
  Redo2, 
  Monitor, 
  Tablet, 
  Smartphone, 
  ZoomIn, 
  ZoomOut, 
  Eye, 
  EyeOff, 
  FileCode,
  RotateCcw
} from "lucide-react";

export default function Toolbar() {
  const { activeProject, updateActiveProjectPage } = useProjectStore();
  const { viewport, setViewportDevice, setViewportScale, zoomIn, zoomOut, zoomReset, previewMode, setPreviewMode, selectedPageId, setSelectedPageId } = useCanvasStore();
  const { undo, redo, canUndo, canRedo } = useHistoryStore();

  const currentPage = activeProject?.pages.find((p) => p.id === selectedPageId);

  const handleUndo = () => {
    if (!currentPage) return;
    const previousRoot = undo(currentPage.rootNode);
    if (previousRoot) {
      updateActiveProjectPage(selectedPageId, { rootNode: previousRoot });
    }
  };

  const handleRedo = () => {
    if (!currentPage) return;
    const nextRoot = redo(currentPage.rootNode);
    if (nextRoot) {
      updateActiveProjectPage(selectedPageId, { rootNode: nextRoot });
    }
  };

  return (
    <div className="h-full flex items-center justify-between px-4 bg-slate-950/80 backdrop-blur-md text-slate-200">
      
      {/* Left: Project title & navigation */}
      <div className="flex items-center gap-3.5">
        <Link
          href="/dashboard"
          className="p-1.5 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition"
          title="Back to Dashboard"
        >
          <ArrowLeft size={16} />
        </Link>
        
        <div className="flex flex-col">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Project</span>
          <span className="text-sm font-semibold text-white truncate max-w-[140px]">
            {activeProject?.name || "No Project Loaded"}
          </span>
        </div>

        {/* Page Switcher */}
        {activeProject && activeProject.pages.length > 1 && (
          <div className="ml-2 border-l border-slate-900 pl-3">
            <select
              value={selectedPageId}
              onChange={(e) => setSelectedPageId(e.target.value)}
              className="bg-slate-900 text-xs font-semibold px-2 py-1 border border-slate-800 rounded focus:outline-none focus:border-indigo-500 text-slate-300"
            >
              {activeProject.pages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.path})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Middle: Viewport device selector & Zoom controls */}
      <div className="flex items-center gap-6">
        {/* Device select */}
        <div className="flex items-center gap-1 border border-slate-900 p-0.5 rounded-lg bg-slate-950">
          <button
            onClick={() => setViewportDevice("desktop")}
            className={`p-1.5 rounded-md transition ${
              viewport.device === "desktop" ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
            }`}
            title="Desktop view"
          >
            <Monitor size={15} />
          </button>
          
          <button
            onClick={() => setViewportDevice("tablet")}
            className={`p-1.5 rounded-md transition ${
              viewport.device === "tablet" ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
            }`}
            title="Tablet view"
          >
            <Tablet size={15} />
          </button>
          
          <button
            onClick={() => setViewportDevice("mobile")}
            className={`p-1.5 rounded-md transition ${
              viewport.device === "mobile" ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
            }`}
            title="Mobile view"
          >
            <Smartphone size={15} />
          </button>
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-1 border-l border-slate-900 pl-6">
          <button
            onClick={zoomOut}
            className="p-1 hover:bg-slate-900 text-slate-400 hover:text-white rounded transition"
            title="Zoom Out"
          >
            <ZoomOut size={14} />
          </button>
          
          <button
            onClick={zoomReset}
            className="text-xs font-semibold px-1.5 py-0.5 hover:bg-slate-900 hover:text-white text-slate-400 rounded transition"
            title="Reset Zoom"
          >
            {viewport.scale}%
          </button>

          <button
            onClick={zoomIn}
            className="p-1 hover:bg-slate-900 text-slate-400 hover:text-white rounded transition"
            title="Zoom In"
          >
            <ZoomIn size={14} />
          </button>
        </div>
      </div>

      {/* Right: History Stack & Toggles */}
      <div className="flex items-center gap-3">
        {/* Undo Redo */}
        <div className="flex items-center gap-1 border-r border-slate-900 pr-3">
          <button
            onClick={handleUndo}
            disabled={!canUndo()}
            className={`p-1.5 rounded transition ${
              canUndo() ? "text-slate-300 hover:bg-slate-900 hover:text-white" : "text-slate-600 pointer-events-none"
            }`}
            title="Undo"
          >
            <Undo2 size={15} />
          </button>
          
          <button
            onClick={handleRedo}
            disabled={!canRedo()}
            className={`p-1.5 rounded transition ${
              canRedo() ? "text-slate-300 hover:bg-slate-900 hover:text-white" : "text-slate-600 pointer-events-none"
            }`}
            title="Redo"
          >
            <Redo2 size={15} />
          </button>
        </div>

        {/* Preview Button */}
        <button
          onClick={() => setPreviewMode(!previewMode)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
            previewMode
              ? "bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500 shadow-md shadow-emerald-600/10"
              : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white"
          }`}
        >
          {previewMode ? (
            <>
              <EyeOff size={13} />
              <span>Exit Preview</span>
            </>
          ) : (
            <>
              <Eye size={13} />
              <span>Preview</span>
            </>
          )}
        </button>

        <button
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/10 transition cursor-not-allowed"
          title="Code generation is disabled in the architectural foundation"
        >
          <FileCode size={13} />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
}
