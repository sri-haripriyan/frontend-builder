# Low-Code Frontend Builder Foundation

A production-grade, highly scalable visual page layout builder architecture built on **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Technical Stack

* **Framework:** Next.js 15 (App Router)
* **Library:** React 19
* **State Management:** Zustand 5
* **Data Fetching:** TanStack Query v5
* **Validation & Forms:** Zod, React Hook Form (with `@hookform/resolvers`)
* **Styling:** Tailwind CSS v4, PostCSS, Vanilla CSS variables

---

## Directory Architecture

This codebase implements a clean, modular, and feature-based folder organization designed to isolate layout layers:

```
├── app/                  # Next.js App Router folders
│   ├── dashboard/        # Stats, quick templates, and active project creation
│   ├── editor/[id]/      # Core workspace loader setting active projects
│   ├── projects/         # Full project manager grid/list search dashboard
│   ├── layout.tsx        # HTML document root with Inter and providers injected
│   └── page.tsx          # Sleek platform welcome/gateway portal
├── builder/              # Low-code builder sub-components
│   └── components/       
│       ├── Canvas.tsx    # Live device viewport layout stage rendering tree nodes
│       ├── EditorShell.tsx # Main grid wrapper organizing workspace panels
│       ├── Inspector.tsx # Component styles, inputs, and padding controllers
│       ├── Sidebar.tsx   # Tabs for Component Palette items and element layers
│       ├── StatusBar.tsx # Selection path breadcrumbs, dimensions, and modes
│       └── Toolbar.tsx   # Scale zoom, device toggles, history undo/redo stack
├── components/           # Shared reusable atomic design system UI components
├── config/               # Global static settings and builder registries
├── features/             # Business modules (project cards, analytics lists)
├── hooks/                # Custom React hooks
├── lib/                  # Core JS utilities and tree helpers
│   ├── tree.ts           # Recursive, immutable node modifiers (add, delete, move)
│   └── utils.ts          # ID generators, deepClone, and conditional class merge
├── providers/            # React client context providers (TanStack Query)
├── store/                # Zustand client state stores
│   ├── canvasStore.ts    # Viewport sizes, scale, and active route paths
│   ├── historyStore.ts   # Undo/redo stack capturing tree snapshot states
│   ├── projectStore.ts   # Active templates list and CRUD databases
│   └── selectionStore.ts # Selected node focus registers
├── styles/               # Styling configurations
│   └── globals.css       # Tailwind v4 imports, dark mode themes, scrollbars
└── types/                # Strict TypeScript declaration interfaces
    └── builder.ts        # Project, Page, Node, Theme and Viewport interfaces
```

---

## State Management Design

We split states into single-responsibility Zustand stores to maximize rendering speed and isolate concerns:

1. **`projectStore`**: Manages all active project metadata and pages. Performs immutable updates when components inside pages change. Contains realistic starting mocks.
2. **`canvasStore`**: Stores scale zooming factors (from 25% to 200%), selected viewport formats (desktop, tablet, mobile dimensions), and page router mappings.
3. **`selectionStore`**: Holds the selected node ID and hovered node ID. Synchronized with both the Canvas nodes and the Sidebar layers tree.
4. **`historyStore`**: Implements a generic command undo/redo history stack (capped at 50 nodes). Before mutating the tree in the Inspector, a snapshot is cloned and pushed onto the history stack.

---

## Core Component Tree Model

Every layout page contains a hierarchical tree structure:

* **`ComponentNode`** (recursive object):
  * `id`: unique alphanumeric tag (`node_xxxxxxx`)
  * `type`: maps to component palette category (e.g. `'container'`, `'heading'`, `'button'`)
  * `name`: customized layer name
  * `props`: properties representing text, styles (`className`), and dimensions
  * `children`: recursive list of nested `ComponentNode` children

Tree adjustments (e.g. updating props, removing subnodes, and reordering elements) are performed immutably in [lib/tree.ts](file:///d:/projects/frontend-builder/lib/tree.ts) to guarantee React triggers clean state transitions.

---

## Local Setup & Development

Run these commands in your terminal to initialize and boot the local workspace:

1. **Install Dependencies:**
   ```bash
   pnpm install
   ```

2. **Boot Dev Server:**
   ```bash
   pnpm dev
   ```

3. **Format Code Styles:**
   ```bash
   pnpm format
   ```

4. **Lint Codebase:**
   ```bash
   pnpm lint
   ```
