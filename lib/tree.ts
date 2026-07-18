import { ComponentNode } from "@/types/builder";

/**
 * Traverses the tree to find a node by its unique ID.
 */
export function findNode(root: ComponentNode, id: string): ComponentNode | null {
  if (root.id === id) return root;
  for (const child of root.children) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

// Keep findNodeById as an alias for backwards compatibility
export const findNodeById = findNode;

/**
 * Resolves the direct parent node of a child node.
 */
export function findParent(root: ComponentNode, childId: string): ComponentNode | null {
  if (root.children.some((c) => c.id === childId)) {
    return root;
  }
  for (const child of root.children) {
    const parent = findParent(child, childId);
    if (parent) return parent;
  }
  return null;
}

/**
 * Determines if childId is a descendant of parentId in the tree.
 */
export function isDescendant(root: ComponentNode, parentId: string, childId: string): boolean {
  const parentNode = findNode(root, parentId);
  if (!parentNode) return false;
  return findNode(parentNode, childId) !== null && parentId !== childId;
}

/**
 * Immutably inserts a node into a target parent node within the tree at a specified index.
 */
export function insertNode(
  root: ComponentNode,
  parentId: string,
  node: ComponentNode,
  index?: number
): ComponentNode {
  if (root.id === parentId) {
    const newChildren = [...root.children];
    const nodeToAdd = { ...node, parentId };
    
    if (typeof index === "number" && index >= 0 && index <= newChildren.length) {
      newChildren.splice(index, 0, nodeToAdd);
    } else {
      newChildren.push(nodeToAdd);
    }
    
    return { ...root, children: newChildren };
  }

  return {
    ...root,
    children: root.children.map((child) => insertNode(child, parentId, node, index)),
  };
}

// Keep addNode as an alias for compatibility
export const addNode = insertNode;

/**
 * Immutably removes a node from the tree by its ID.
 * Returns the new root node and the removed node.
 */
export function removeNode(
  root: ComponentNode,
  id: string
): { root: ComponentNode; removedNode: ComponentNode | null } {
  let removedNode: ComponentNode | null = null;

  function recurse(node: ComponentNode): ComponentNode {
    const childIndex = node.children.findIndex((c) => c.id === id);
    if (childIndex !== -1) {
      removedNode = node.children[childIndex];
      const newChildren = node.children.filter((_, i) => i !== childIndex);
      return { ...node, children: newChildren };
    }
    
    return {
      ...node,
      children: node.children.map(recurse),
    };
  }

  // If the target is the root itself, we cannot delete it but we return it as "removed"
  if (root.id === id) {
    return { root, removedNode: root };
  }

  const newRoot = recurse(root);
  return { root: newRoot, removedNode };
}

/**
 * Immutably updates the properties (props) of a specific node.
 */
export function updateNodeProps(
  root: ComponentNode,
  id: string,
  newProps: Record<string, unknown>
): ComponentNode {
  if (root.id === id) {
    return {
      ...root,
      props: {
        ...root.props,
        ...newProps,
      },
    };
  }

  return {
    ...root,
    children: root.children.map((child) => updateNodeProps(child, id, newProps)),
  };
}

/**
 * Immutably moves a node from its current parent to a new parent at a specific position.
 */
export function moveNode(
  root: ComponentNode,
  nodeId: string,
  targetParentId: string,
  index: number
): ComponentNode {
  // 1. Remove the node from its current parent
  const { root: treeWithRemoved, removedNode } = removeNode(root, nodeId);
  
  if (!removedNode) {
    // Node wasn't found in tree; return original tree
    return root;
  }

  // 2. Add the removed node to the target parent at the specified index
  return insertNode(treeWithRemoved, targetParentId, removedNode, index);
}
