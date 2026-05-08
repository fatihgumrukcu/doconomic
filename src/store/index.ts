import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { User, ThemeMode } from "@/types";

interface AppState {
  user: User | null;
  theme: ThemeMode;
  sidebarOpen: boolean;
  setUser: (user: User | null) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    (set) => ({
      user: null,
      theme: "dark",
      sidebarOpen: true,
      setUser: (user) => set({ user }),
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
    }),
    { name: "DoconomicStore" }
  )
);
