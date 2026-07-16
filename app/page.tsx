import Link from "next/link";
import { ArrowRight, LayoutGrid, Layers, Settings2, Sparkles, FolderOpen } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-4">
      {/* Decorative backdrop gradients */}
      <div className="absolute top-0 -left-40 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute bottom-0 -right-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Main Container */}
      <div className="glass-panel relative z-10 w-full max-w-3xl rounded-2xl p-8 text-center md:p-12 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-500/10 rounded-full border border-indigo-500/20 mb-6">
          <Sparkles size={14} />
          <span>Next.js 15 + React 19 Production Ready</span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl mb-4">
          Low-Code <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">Frontend Builder</span>
        </h1>

        <p className="mx-auto max-w-xl text-base text-slate-400 sm:text-lg mb-8">
          Build high-performance React layouts with Zustand state, custom CSS configurations, and tree-based node components.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
          <Link
            href="/editor/proj-1"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-lg hover:shadow-indigo-500/20 transition duration-200"
          >
            <span>Launch Editor</span>
            <ArrowRight size={16} />
          </Link>
          
          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 transition duration-200"
          >
            <FolderOpen size={16} />
            <span>Manage Projects</span>
          </Link>
          
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 transition duration-200"
          >
            <LayoutGrid size={16} />
            <span>View Dashboard</span>
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-2 w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 mb-4 flex items-center justify-center">
              <Layers size={20} />
            </div>
            <h3 className="font-semibold text-white mb-1">Tree Structure</h3>
            <p className="text-xs text-slate-400">
              Immutably modify component nodes, update layouts, and manage nested elements.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-2 w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 mb-4 flex items-center justify-center">
              <Settings2 size={20} />
            </div>
            <h3 className="font-semibold text-white mb-1">Zustand Store</h3>
            <p className="text-xs text-slate-400">
              Isolated states for canvas viewports, selection registers, and undo/redo stacks.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="p-2 w-10 h-10 rounded-lg bg-purple-500/10 text-purple-400 mb-4 flex items-center justify-center">
              <Sparkles size={20} />
            </div>
            <h3 className="font-semibold text-white mb-1">Modern Shell</h3>
            <p className="text-xs text-slate-400">
              Sleek CSS Grid editor interface with sidebars, canvas frames, and status bars.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
