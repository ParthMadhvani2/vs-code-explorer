export type NodeType = "file" | "folder";

export interface TreeNode {
  id: string;
  name: string;
  type: NodeType;
  parentId: string | null;
  childrenIds: string[];
}
