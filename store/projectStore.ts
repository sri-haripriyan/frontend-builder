import { create } from "zustand";
import { Project, Page } from "@/types/builder";

interface ProjectState {
  projects: Project[];
  activeProject: Project | null;
  
  // Actions
  setProjects: (projects: Project[]) => void;
  setActiveProject: (project: Project | null) => void;
  createProject: (name: string, description?: string) => Project;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  updateActiveProjectPage: (pageId: string, pageUpdates: Partial<Page>) => void;
}

const mockProjects: Project[] = [
  {
    id: "proj-1",
    name: "Portfolio Website",
    description: "Personal portfolio displaying developer projects and work details.",
    createdAt: new Date("2026-07-10T10:00:00Z").toISOString(),
    updatedAt: new Date("2026-07-16T12:00:00Z").toISOString(),
    theme: {
      mode: "light",
      primaryColor: "#4f46e5",
      secondaryColor: "#10b981",
      fontFamily: "Inter",
      borderRadius: "md",
    },
    pages: [
      {
        id: "page-1-home",
        name: "Home",
        path: "/",
        rootNode: {
          id: "root-home",
          type: "container",
          name: "Main Wrapper",
          props: { className: "p-8 max-w-4xl mx-auto flex flex-col gap-6" },
          children: [
            {
              id: "hero-title",
              type: "text",
              name: "Hero Title",
              props: { text: "Creative Developer & Designer", className: "text-4xl font-extrabold text-slate-900 dark:text-white" },
              children: [],
            },
            {
              id: "hero-sub",
              type: "text",
              name: "Hero Subtitle",
              props: { text: "Crafting beautiful high-performance web products with Next.js & Tailwind.", className: "text-lg text-slate-600 dark:text-slate-400" },
              children: [],
            },
            {
              id: "hero-layout-row",
              type: "row",
              name: "Hero Layout Row",
              props: { className: "mt-4 items-center justify-between" },
              children: [
                {
                  id: "cta-col",
                  type: "column",
                  name: "CTA Column",
                  props: { className: "justify-center items-start gap-4" },
                  children: [
                    {
                      id: "hero-cta",
                      type: "button",
                      name: "CTA Button",
                      props: { text: "View Portfolio", className: "px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition" },
                      children: [],
                    }
                  ]
                },
                {
                  id: "media-col",
                  type: "column",
                  name: "Media Column",
                  props: { className: "items-center" },
                  children: [
                    {
                      id: "hero-image",
                      type: "image",
                      name: "Hero Image",
                      props: { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80", alt: "Dashboard Abstract Layout Graphic", className: "h-32 w-48 rounded-lg" },
                      children: [],
                    }
                  ]
                }
              ]
            }
          ]
        }
      },
      {
        id: "page-1-about",
        name: "About",
        path: "/about",
        rootNode: {
          id: "root-about",
          type: "container",
          name: "About Container",
          props: { className: "p-8 max-w-4xl mx-auto" },
          children: [
            {
              id: "about-title",
              type: "text",
              name: "About Header",
              props: { text: "About Me", className: "text-3xl font-bold mb-4" },
              children: [],
            }
          ]
        }
      }
    ]
  },
  {
    id: "proj-2",
    name: "SaaS Dashboard",
    description: "Enterprise dashboard layout with widgets and analytical graphs.",
    createdAt: new Date("2026-07-12T14:30:00Z").toISOString(),
    updatedAt: new Date("2026-07-15T09:15:00Z").toISOString(),
    theme: {
      mode: "dark",
      primaryColor: "#6366f1",
      secondaryColor: "#10b981",
      fontFamily: "Inter",
      borderRadius: "lg",
    },
    pages: [
      {
        id: "page-2-dash",
        name: "Dashboard",
        path: "/dashboard",
        rootNode: {
          id: "root-dash",
          type: "container",
          name: "Dashboard Canvas",
          props: { className: "p-6 grid grid-cols-3 gap-4" },
          children: []
        }
      }
    ]
  }
];

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: mockProjects,
  activeProject: mockProjects[0],
  
  setProjects: (projects) => set({ projects }),
  
  setActiveProject: (activeProject) => set({ activeProject }),
  
  createProject: (name, description) => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name,
      description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      theme: {
        mode: "light",
        primaryColor: "#4f46e5",
        secondaryColor: "#10b981",
        fontFamily: "Inter",
        borderRadius: "md",
      },
      pages: [
        {
          id: `page-${Date.now()}`,
          name: "Home",
          path: "/",
          rootNode: {
            id: `root-${Date.now()}`,
            type: "container",
            name: "Body Container",
            props: { className: "p-8 max-w-4xl mx-auto flex flex-col gap-4" },
            children: [
              {
                id: `heading-${Date.now()}`,
                type: "text",
                name: "Heading Text",
                props: { text: "Hello World", className: "text-3xl font-bold" },
                children: []
              }
            ]
          }
        }
      ]
    };
    
    set((state) => ({
      projects: [...state.projects, newProject],
      activeProject: state.activeProject ? state.activeProject : newProject,
    }));
    
    return newProject;
  },
  
  updateProject: (id, updates) => set((state) => {
    const updatedProjects = state.projects.map((p) =>
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );
    const activeProject = state.activeProject?.id === id 
      ? updatedProjects.find((p) => p.id === id) || null 
      : state.activeProject;
    return { projects: updatedProjects, activeProject };
  }),
  
  deleteProject: (id) => set((state) => {
    const updatedProjects = state.projects.filter((p) => p.id !== id);
    const activeProject = state.activeProject?.id === id 
      ? (updatedProjects[0] || null) 
      : state.activeProject;
    return { projects: updatedProjects, activeProject };
  }),

  updateActiveProjectPage: (pageId, pageUpdates) => set((state) => {
    if (!state.activeProject) return {};

    const updatedPages = state.activeProject.pages.map((p) =>
      p.id === pageId ? { ...p, ...pageUpdates } : p
    );

    const updatedActiveProject = {
      ...state.activeProject,
      pages: updatedPages,
      updatedAt: new Date().toISOString(),
    };

    const updatedProjects = state.projects.map((p) =>
      p.id === state.activeProject!.id ? updatedActiveProject : p
    );

    return {
      projects: updatedProjects,
      activeProject: updatedActiveProject,
    };
  }),
}));
