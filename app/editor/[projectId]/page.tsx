"use client";

import { use, useEffect } from "react";
import { useProjectStore } from "@/store/projectStore";
import { useCanvasStore } from "@/store/canvasStore";
import EditorShell from "@/builder/components/EditorShell";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

interface EditorPageProps {
  params: Promise<{ projectId: string }>;
}

export default function EditorPage({ params }: EditorPageProps) {
  const { projectId } = use(params);
  const { projects, activeProject, setActiveProject } = useProjectStore();
  const { selectedPageId, setSelectedPageId } = useCanvasStore();

  useEffect(() => {
    const project = projects.find((p) => p.id === projectId) || null;
    setActiveProject(project);
    
    // Automatically select the default page if none is active
    if (project && project.pages.length > 0) {
      const homePage = project.pages.find((p) => p.path === "/") || project.pages[0];
      setSelectedPageId(homePage.id);
    }
  }, [projectId, projects, setActiveProject, setSelectedPageId]);

  if (!activeProject) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-slate-950 text-slate-100 gap-4">
        <Loader2 size={32} className="animate-spin text-indigo-500 mb-2" />
        <h1 className="text-xl font-bold text-slate-400">Loading Workspace...</h1>
        <p className="text-sm text-slate-500">Checking project files and components</p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300 mt-4 transition"
        >
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    );
  }

  return <EditorShell />;
}
