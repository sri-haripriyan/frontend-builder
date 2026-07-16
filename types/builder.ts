export interface Theme {
  mode: "light" | "dark" | "system";
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  borderRadius: "none" | "sm" | "md" | "lg" | "full";
}

export interface ComponentNode {
  id: string;
  type: string; // matches ComponentDefinition.type (e.g., 'container', 'button', 'text')
  name: string; // user-defined layer name (e.g., 'Hero Button')
  props: Record<string, any>; // style properties, text content, attributes
  children: ComponentNode[]; // child nodes in the component tree
  parentId?: string; // reference to the parent component ID
}

export interface ComponentDefinition {
  type: string; // unique component type identifier
  name: string; // display name in the palette
  icon: string; // Lucide icon identifier string (e.g., 'Square', 'Type', 'Button')
  category: "Layout" | "Basic" | "Form" | "Media" | "Advanced";
  defaultProps: Record<string, any>; // baseline properties
  hasChildren: boolean; // whether nodes can be dragged inside it
  allowedChildren?: string[]; // specific component types allowed as children (if restricted)
}

export interface Page {
  id: string;
  name: string;
  path: string; // web route (e.g., '/about')
  rootNode: ComponentNode; // root layout node of this page (e.g., container/section)
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  pages: Page[];
  theme: Theme;
}

export interface CanvasViewport {
  device: "desktop" | "tablet" | "mobile";
  width: number;
  height: number;
  scale: number; // zoom percentage (e.g., 100, 85)
}

export interface SelectionState {
  selectedNodeId: string | null;
  selectedPageId: string;
  hoveredNodeId: string | null;
}

export interface HistoryItem {
  rootNode: ComponentNode; // snapshot of the page's node tree
  description: string; // visual explanation of the change (e.g., 'Added Button')
}

export interface HistoryState {
  past: HistoryItem[];
  future: HistoryItem[];
}
