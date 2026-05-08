import { create } from "zustand";

/* ─── Types ──────────────────────────────────────────────────── */

export type ToolId = "select" | "text" | "highlight" | "draw" | "erase" | "shapes";

export interface DrawAnnotation {
  id: string; type: "draw"; page: number;
  points: { x: number; y: number }[];
  color: string; strokeWidth: number;
}
export interface HighlightAnnotation {
  id: string; type: "highlight"; page: number;
  x: number; y: number; w: number; h: number; color: string;
}
export interface TextAnnotation {
  id: string; type: "text"; page: number;
  x: number; y: number; w: number; h: number;
  content: string; fontSize: number; color: string;
}
export interface ShapeAnnotation {
  id: string; type: "shape"; page: number;
  x: number; y: number; w: number; h: number;
}
export type Annotation = DrawAnnotation | HighlightAnnotation | TextAnnotation | ShapeAnnotation;

/* ─── Store ──────────────────────────────────────────────────── */

interface EditorStore {
  activeTool: ToolId;
  zoom: number;
  currentPage: number;
  pageCount: number;
  sidebarOpen: boolean;
  searchOpen: boolean;
  searchQuery: string;
  annotations: Annotation[];

  setActiveTool: (t: ToolId) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  setCurrentPage: (p: number) => void;
  setPageCount: (n: number) => void;
  prevPage: () => void;
  nextPage: () => void;
  toggleSidebar: () => void;
  toggleSearch: () => void;
  setSearchQuery: (q: string) => void;
  addAnnotation: (a: Annotation) => void;
  removeAnnotation: (id: string) => void;
  updateAnnotation: (id: string, patch: Partial<Annotation>) => void;
  reset: () => void;
}

const DEFAULT: Pick<EditorStore,
  "activeTool" | "zoom" | "currentPage" | "pageCount" |
  "sidebarOpen" | "searchOpen" | "searchQuery" | "annotations"
> = {
  activeTool: "select",
  zoom: 100,
  currentPage: 0,
  pageCount: 0,
  sidebarOpen: true,
  searchOpen: false,
  searchQuery: "",
  annotations: [],
};

export const useEditorStore = create<EditorStore>((set) => ({
  ...DEFAULT,

  setActiveTool: (t) => set({ activeTool: t }),

  zoomIn: () => set((s) => ({ zoom: Math.min(s.zoom + 10, 200) })),
  zoomOut: () => set((s) => ({ zoom: Math.max(s.zoom - 10, 50) })),
  resetZoom: () => set({ zoom: 100 }),

  setCurrentPage: (p) => set({ currentPage: p }),
  setPageCount: (n) => set({ pageCount: n, currentPage: 0 }),
  prevPage: () => set((s) => ({ currentPage: Math.max(s.currentPage - 1, 0) })),
  nextPage: () => set((s) => ({ currentPage: Math.min(s.currentPage + 1, s.pageCount - 1) })),

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  toggleSearch: () =>
    set((s) => ({ searchOpen: !s.searchOpen, searchQuery: s.searchOpen ? "" : s.searchQuery })),
  setSearchQuery: (q) => set({ searchQuery: q }),

  addAnnotation: (a) => set((s) => ({ annotations: [...s.annotations, a] })),
  removeAnnotation: (id) => set((s) => ({ annotations: s.annotations.filter((a) => a.id !== id) })),
  updateAnnotation: (id, patch) =>
    set((s) => ({
      annotations: s.annotations.map((a) =>
        a.id === id ? ({ ...a, ...patch } as Annotation) : a
      ),
    })),

  reset: () => set(DEFAULT),
}));
