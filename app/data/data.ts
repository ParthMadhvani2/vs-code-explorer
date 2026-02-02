import { TreeNode } from "@/type/types";


export const treeNodes: Record<string, TreeNode> = {
  root: {
    id: "root",
    name: "project",
    type: "folder",
    parentId: null,
    childrenIds: ["src", "public", "config", "docs"],
  },

  src: {
    id: "src",
    name: "src",
    type: "folder",
    parentId: "root",
    childrenIds: ["components", "pages", "hooks", "utils", "styles"],
  },

  components: {
    id: "components",
    name: "components",
    type: "folder",
    parentId: "src",
    childrenIds: ["ui", "layout", "editor"],
  },

  ui: {
    id: "ui",
    name: "ui",
    type: "folder",
    parentId: "components",
    childrenIds: ["Button.tsx", "Input.tsx", "Modal.tsx"],
  },

  "Button.tsx": {
    id: "Button.tsx",
    name: "Button.tsx",
    type: "file",
    parentId: "ui",
    childrenIds: [],
  },

  "Input.tsx": {
    id: "Input.tsx",
    name: "Input.tsx",
    type: "file",
    parentId: "ui",
    childrenIds: [],
  },

  "Modal.tsx": {
    id: "Modal.tsx",
    name: "Modal.tsx",
    type: "file",
    parentId: "ui",
    childrenIds: [],
  },

  layout: {
    id: "layout",
    name: "layout",
    type: "folder",
    parentId: "components",
    childrenIds: ["Sidebar.tsx", "Navbar.tsx"],
  },

  "Sidebar.tsx": {
    id: "Sidebar.tsx",
    name: "Sidebar.tsx",
    type: "file",
    parentId: "layout",
    childrenIds: [],
  },

  "Navbar.tsx": {
    id: "Navbar.tsx",
    name: "Navbar.tsx",
    type: "file",
    parentId: "layout",
    childrenIds: [],
  },

  pages: {
    id: "pages",
    name: "pages",
    type: "folder",
    parentId: "src",
    childrenIds: ["dashboard.tsx", "settings.tsx"],
  },

  "dashboard.tsx": {
    id: "dashboard.tsx",
    name: "dashboard.tsx",
    type: "file",
    parentId: "pages",
    childrenIds: [],
  },

  "settings.tsx": {
    id: "settings.tsx",
    name: "settings.tsx",
    type: "file",
    parentId: "pages",
    childrenIds: [],
  },

  hooks: {
    id: "hooks",
    name: "hooks",
    type: "folder",
    parentId: "src",
    childrenIds: ["useAuth.ts", "useTheme.ts"],
  },

  "useAuth.ts": {
    id: "useAuth.ts",
    name: "useAuth.ts",
    type: "file",
    parentId: "hooks",
    childrenIds: [],
  },

  "useTheme.ts": {
    id: "useTheme.ts",
    name: "useTheme.ts",
    type: "file",
    parentId: "hooks",
    childrenIds: [],
  },

  utils: {
    id: "utils",
    name: "utils",
    type: "folder",
    parentId: "src",
    childrenIds: ["api.ts", "format.ts"],
  },

  "api.ts": {
    id: "api.ts",
    name: "api.ts",
    type: "file",
    parentId: "utils",
    childrenIds: [],
  },

  "format.ts": {
    id: "format.ts",
    name: "format.ts",
    type: "file",
    parentId: "utils",
    childrenIds: [],
  },

  styles: {
    id: "styles",
    name: "styles",
    type: "folder",
    parentId: "src",
    childrenIds: ["globals.css", "theme.css"],
  },

  "globals.css": {
    id: "globals.css",
    name: "globals.css",
    type: "file",
    parentId: "styles",
    childrenIds: [],
  },

  "theme.css": {
    id: "theme.css",
    name: "theme.css",
    type: "file",
    parentId: "styles",
    childrenIds: [],
  },

  public: {
    id: "public",
    name: "public",
    type: "folder",
    parentId: "root",
    childrenIds: ["logo.png", "favicon.ico"],
  },

  "logo.png": {
    id: "logo.png",
    name: "logo.png",
    type: "file",
    parentId: "public",
    childrenIds: [],
  },

  "favicon.ico": {
    id: "favicon.ico",
    name: "favicon.ico",
    type: "file",
    parentId: "public",
    childrenIds: [],
  },

  config: {
    id: "config",
    name: "config",
    type: "folder",
    parentId: "root",
    childrenIds: ["next.config.js", "tailwind.config.js"],
  },

  "next.config.js": {
    id: "next.config.js",
    name: "next.config.js",
    type: "file",
    parentId: "config",
    childrenIds: [],
  },

  "tailwind.config.js": {
    id: "tailwind.config.js",
    name: "tailwind.config.js",
    type: "file",
    parentId: "config",
    childrenIds: [],
  },

  docs: {
    id: "docs",
    name: "docs",
    type: "folder",
    parentId: "root",
    childrenIds: ["README.md", "architecture.md"],
  },

  "README.md": {
    id: "README.md",
    name: "README.md",
    type: "file",
    parentId: "docs",
    childrenIds: [],
  },

  "architecture.md": {
    id: "architecture.md",
    name: "architecture.md",
    type: "file",
    parentId: "docs",
    childrenIds: [],
  },
};
