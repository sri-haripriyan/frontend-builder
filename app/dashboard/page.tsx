"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useProjectStore } from "@/store/projectStore";
import { 
  Folder, 
  Layers, 
  Palette, 
  Plus, 
  ExternalLink, 
  Calendar, 
  BarChart2, 
  ChevronRight,
  Sparkles
} from "lucide-react";
import { useState } from "react";

// Form Schema
const createProjectSchema = z.object({
  name: z.string().min(3, "Project name must be at least 3 characters"),
  description: z.string().max(100, "Description must be 100 characters or less").optional(),
});

type CreateProjectFormValues = z.infer<typeof createProjectSchema>;

export default function Dashboard() {
  const { projects, createProject } = useProjectStore();
  const [showModal, setShowModal] = useState(false);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateProjectFormValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = (data: CreateProjectFormValues) => {
    createProject(data.name, data.description);
    reset();
    setShowModal(false);
  };

  // Helper stats
  const totalProjects = projects.length;
  const totalPages = projects.reduce((acc, p) => acc + p.pages.length, 0);
  const activeThemes = Array.from(new Set(projects.map((p) => p.theme.mode))).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
              <BarChart2 className="text-indigo-500" />
              <span>Builder Dashboard</span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Manage your visual layout pages, global themes, and page nodes.
            </p>
          </div>
          
          <div className="flex gap-3">
            <Link 
              href="/projects"
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white transition duration-150"
            >
              All Projects
            </Link>
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition duration-150 shadow-md shadow-indigo-600/10"
            >
              <Plus size={16} />
              <span>Create Project</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-900/40 border border-slate-900 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-lg">
              <Folder size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Projects</p>
              <h3 className="text-2xl font-bold text-white mt-1">{totalProjects}</h3>
            </div>
          </div>
          
          <div className="p-6 bg-slate-900/40 border border-slate-900 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <Layers size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Pages</p>
              <h3 className="text-2xl font-bold text-white mt-1">{totalPages}</h3>
            </div>
          </div>

          <div className="p-6 bg-slate-900/40 border border-slate-900 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-lg">
              <Palette size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Design Themes</p>
              <h3 className="text-2xl font-bold text-white mt-1">{activeThemes}</h3>
            </div>
          </div>
        </div>

        {/* main list dashboard columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent projects list */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Recent Workspaces</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((project) => (
                <div key={project.id} className="p-5 bg-slate-900/30 hover:bg-slate-900/50 border border-slate-900 hover:border-slate-800 rounded-xl transition duration-200 flex flex-col justify-between h-44 group">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-slate-200 group-hover:text-indigo-400 transition">
                        {project.name}
                      </h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        project.theme.mode === "dark" ? "bg-slate-800 text-slate-300" : "bg-indigo-950 text-indigo-400"
                      }`}>
                        {project.theme.mode.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                      {project.description || "No description provided."}
                    </p>
                  </div>

                  <div className="border-t border-slate-900/80 pt-3 mt-4 flex justify-between items-center text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </span>
                    
                    <Link
                      href={`/editor/${project.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-indigo-400 hover:text-indigo-300 transition"
                    >
                      <span>Open Editor</span>
                      <ExternalLink size={12} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick tips & Template suggestions */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Quick templates</span>
            </h2>
            
            <div className="space-y-3">
              <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-xl hover:border-slate-800 transition flex items-center justify-between cursor-not-allowed group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300">Empty Page</h4>
                    <p className="text-[11px] text-slate-500">Pure canvas with custom grid</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-700 group-hover:text-slate-500" />
              </div>

              <div className="p-4 bg-slate-900/20 border border-slate-900 rounded-xl hover:border-slate-800 transition flex items-center justify-between cursor-not-allowed group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300">Landing Page</h4>
                    <p className="text-[11px] text-slate-500">Pre-built Hero, features & CTAs</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-700 group-hover:text-slate-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Creation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 max-w-md w-full rounded-xl p-6 shadow-2xl space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">Create New Project</h3>
              <p className="text-xs text-slate-400">Initialize a new project canvas and visual pages.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400">Project Name</label>
                <input
                  type="text"
                  placeholder="e.g. Landing Page Builder"
                  className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 text-white placeholder-slate-600 transition"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-red-400 font-medium">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400">Description (Optional)</label>
                <textarea
                  placeholder="Briefly describe what this workspace will build..."
                  className="w-full px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 text-white placeholder-slate-600 h-20 resize-none transition"
                  {...register("description")}
                />
                {errors.description && (
                  <p className="text-xs text-red-400 font-medium">{errors.description.message}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition"
                >
                  Cancel
                </button>
                
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white transition shadow-lg shadow-indigo-600/10"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
