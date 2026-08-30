// Recursive tree traversal — pre-order.
// Tree = self-similar structure → рекурсия читается естественно.
//
// Each recursive call обрабатывает поддерево. Стек глубины = высота дерева.
// Для сбалансированного BST log(n), для linked-list-shaped дерева = n.

export interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}

/** Pre-order: root → children (each in-order). */
export function preOrder<T>(node: TreeNode<T>, visit: (v: T) => void): void {
  visit(node.value);
  for (const child of node.children) {
    preOrder(child, visit);
  }
}

/** Count total nodes — тот же паттерн. */
export function countNodes<T>(node: TreeNode<T>): number {
  return 1 + node.children.reduce((sum, c) => sum + countNodes(c), 0);
}

if (import.meta.main) {
  const tree: TreeNode<number> = {
    value: 1,
    children: [
      { value: 2, children: [{ value: 4, children: [] }, { value: 5, children: [] }] },
      { value: 3, children: [] },
    ],
  };

  const visited: number[] = [];
  preOrder(tree, (v) => visited.push(v));
  const expected = [1, 2, 4, 5, 3];

  const assert = (cond: boolean, msg: string) => {
    if (!cond) throw new Error(`assertion failed: ${msg}`);
  };
  assert(JSON.stringify(visited) === JSON.stringify(expected), 'pre-order visit');
  assert(countNodes(tree) === 5, 'countNodes = 5');
  console.log('✓ tree-traversal passes 2 assertions');
}
