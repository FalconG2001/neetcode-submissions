/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
        if (!subRoot) return true;
        if (!root) return false;

        const stack = [root];

        while (stack.length > 0) {
            const node = stack.pop();

            if (node.val === subRoot.val) {
                if (this.isSameTree(node, subRoot)) {
                    return true;
                }
            }

            if (node.right) stack.push(node.right);
            if (node.left) stack.push(node.left);
        }

        return false;
    }

    isSameTree(p: TreeNode, q: TreeNode): boolean {
        if (!p && !q) return true;
        if (!p || !q) return false;
        if (p.val !== q.val) return false;

        return this.isSameTree(p.left, q.left) && this.isSameTree(p.right, q.right);
    }
}
