"use client";

import Link from "next/link";
import { useState } from "react";
import { useProjectStore } from "@/store/projectStore";
import { 
  Search, 
  Trash2, 
  ExternalLink, 
  Grid, 
  List, 
  ArrowLeft, 
  FolderOpen, 
  Calendar, 
  Layers, 
  Plus
} from "lucide-react";

export default function ProjectsPage() {
  const { projects, deleteProject, createProject } = useProjectStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateDemo = () => {
    const name = `Demo Project ${projects.length + 1}`;
    createProject(name, "Quick demo layout created from the projects workspace.");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Navigation & Title */}
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition duration-150"
          >
            <ArrowLeft size={14} />
            <span>Back to Gateway</span>
          </Link>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
                <FolderOpen className="text-indigo-500" />
                <span>Project Workspaces</span>
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Access your visual sites, manage page nodes, and delete deprecated projects.
              </p>
            </div>

            <button
              onClick={handleCreateDemo}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition duration-150 shadow-md shadow-indigo-600/10"
            >
              <Plus size={16} />
              <span>Quick Project</span>
            </button>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-900/40 p-4 border border-slate-900 rounded-xl">
          {/* Search bar */}
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-lg text-white placeholder-slate-600 transition"
            />
          </div>

          {/* Grid/List View Toggles */}
          <div className="flex items-center gap-2 border border-slate-800 p-1 rounded-lg bg-slate-950">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded transition ${viewMode === "grid" ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"}`}
              title="Grid View"
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded transition ${viewMode === "list" ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"}`}
              title="List View"
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Projects List */}
        {filteredProjects.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-slate-800 rounded-xl bg-slate-900/10">
            <p className="text-sm text-slate-500">No project workspaces match your search query.</p>
          </div>
        ) : viewMode === "grid" ? (
          /* Grid Layout */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="p-6 bg-slate-900/30 border border-slate-900 rounded-xl flex flex-col justify-between h-52 group hover:border-slate-800 transition duration-200"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-white group-hover:text-indigo-400 transition">
                      {project.name}
                    </h3>
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-800/50 rounded transition"
                      title="Delete Project"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3">
                    {project.description || "No project description provided."}
                  </p>
                </div>

                <div className="border-t border-slate-900 pt-4 flex justify-between items-center text-[11px] text-slate-500 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} />
                    <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                  </span>
                  
                  <span className="flex items-center gap-1.5">
                    <Layers size={12} />
                    <span>{project.pages.length} Pages</span>
                  </span>

                  <Link
                    href={`/editor/${project.id}`}
                    className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition duration-150"
                  >
                    <span>Editor</span>
                    <ExternalLink size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List Layout */
          <div className="border border-slate-900 bg-slate-900/10 rounded-xl overflow-hidden">
            <div className="min-w-full divide-y divide-slate-900">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-slate-900/30 transition"
                >
                  <div className="space-y-1">
                    <h3 className="font-bold text-white text-sm">{project.name}</h3>
                    <p className="text-xs text-slate-400 max-w-xl line-clamp-1">{project.description || "—"}</p>
                  </div>

                  <div className="flex items-center gap-6 justify-between sm:justify-end text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </span>

                    <span className="flex items-center gap-1">
                      <Layers size={12} />
                      {project.pages.length} Pages
                    </span>

                    <div className="flex items-center gap-3">
                      <Link
                        href={`/editor/${project.id}`}
                        className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold transition"
                      >
                        <span>Open</span>
                        <ExternalLink size={12} />
                      </Link>
                      
                      <button
                        onClick={() => deleteProject(project.id)}
                        className="p-1 text-slate-500 hover:text-red-400 hover:bg-slate-800/40 rounded transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
