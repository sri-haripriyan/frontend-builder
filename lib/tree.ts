import { ComponentNode } from "@/types/builder";

/**
 * Traverses the tree to find a node by its unique ID.
 */
export function findNodeById(node: ComponentNode, id: string): ComponentNode | null {
  if (node.id === id) {
    return node;
  }
  for (const child of node.children) {
    const found = findNodeById(child, id);
    if (found) return found;
  }
  return null;
}

/**
 * Immutably adds a node to a target parent node within the tree.
 */
export function addNode(
  root: ComponentNode,
  parentId: string,
  newNode: ComponentNode,
  index?: number
): ComponentNode {
  if (root.id === parentId) {
    const newChildren = [...root.children];
    const nodeToAdd = { ...newNode, parentId };
    
    if (typeof index === "number" && index >= 0 && index <= newChildren.length) {
      newChildren.splice(index, 0, nodeToAdd);
    } else {
      newChildren.push(nodeToAdd);
    }
    
    return { ...root, children: newChildren };
  }

  return {
    ...root,
    children: root.children.map((child) => addNode(child, parentId, newNode, index)),
  };
}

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
  return addNode(treeWithRemoved, targetParentId, removedNode, index);
}
