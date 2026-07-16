"use client";

import Toolbar from "./Toolbar";
import Sidebar from "./Sidebar";
import Canvas from "./Canvas";
import Inspector from "./Inspector";
import StatusBar from "./StatusBar";
import { useCanvasStore } from "@/store/canvasStore";

export default function EditorShell() {
  const { previewMode } = useCanvasStore();

  const shellGridStyle = {
    display: "grid",
    gridTemplateRows: "52px minmax(0, 1fr) 32px",
    gridTemplateColumns: previewMode ? "0px 1fr 0px" : "280px minmax(0, 1fr) 320px",
    gridTemplateAreas: `
      "toolbar toolbar toolbar"
      "sidebar canvas inspector"
      "statusbar statusbar statusbar"
    `,
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
  };

  return (
    <div style={shellGridStyle} className="bg-slate-950 text-slate-100 font-sans select-none antialiased">
      {/* 1. Toolbar */}
      <div style={{ gridArea: "toolbar" }} className="z-30 border-b border-slate-900">
        <Toolbar />
      </div>
      
      {/* 2. Sidebar Panel */}
      <div 
        style={{ gridArea: "sidebar" }} 
        className={`z-20 overflow-hidden border-r border-slate-900 bg-slate-950/40 backdrop-blur-md transition-all duration-300 ${
          previewMode ? "pointer-events-none opacity-0 border-none" : "opacity-100"
        }`}
      >
        <Sidebar />
      </div>

      {/* 3. Central Interactive Canvas */}
      <div style={{ gridArea: "canvas" }} className="z-10 bg-canvas-bg overflow-hidden relative">
        <Canvas />
      </div>

      {/* 4. Properties Inspector */}
      <div 
        style={{ gridArea: "inspector" }} 
        className={`z-20 overflow-hidden border-l border-slate-900 bg-slate-950/40 backdrop-blur-md transition-all duration-300 ${
          previewMode ? "pointer-events-none opacity-0 border-none" : "opacity-100"
        }`}
      >
        <Inspector />
      </div>

      {/* 5. Bottom Status Bar */}
      <div style={{ gridArea: "statusbar" }} className="z-30 border-t border-slate-900 bg-slate-950 flex items-center">
        <StatusBar />
      </div>
    </div>
  );
}
