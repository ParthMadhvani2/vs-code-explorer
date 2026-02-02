import { create } from "zustand";

interface TreeState {
  expanded: Set<string>;
  toggle: (id: string) => void;
}

export const useTreeStore = create<TreeState>((set) => ({
  expanded: new Set(),

  toggle: (id) =>
    set((state) => {
      const next = new Set(state.expanded);
      next.has(id) ? next.delete(id) : next.add(id);
      return { expanded: next };
    }),
}));
