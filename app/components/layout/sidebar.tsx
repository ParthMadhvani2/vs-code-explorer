import { TreeNode } from "../ui/treenode";


export function Sidebar() {
  return (
    <aside className="w-72 h-screen border-r overflow-y-auto">
      <TreeNode id="root" />
    </aside>
  );
}
