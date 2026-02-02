'use client'

import { treeNodes } from "@/app/data/data";
import { useTreeStore } from "@/store/useTreeStore";
import { memo } from "react";

interface Props {
  id: string;
  depth?: number;
}

export const TreeNode = memo(function TreeNode({ id, depth = 0 }: Props) {
  const node = treeNodes[id];
  const expanded = useTreeStore((s) => s.expanded.has(id));
  const toggle = useTreeStore((s) => s.toggle);

  const isFolder = node.type === "folder";

  return (
    <div>
      <div
        style={{ paddingLeft: depth * 14 }}
        className="flex gap-2 px-2 py-1 hover:bg-gray-100 cursor-pointer"
        onClick={() => isFolder && toggle(id)}
      >
        {isFolder ? (expanded ? "📂" : "📁") : "📄"}
        {node.name}
      </div>

      {isFolder &&
        expanded &&
        node.childrenIds.map((childId) => (
          <TreeNode key={childId} id={childId} depth={depth + 1} />
        ))}
    </div>
  );
});
